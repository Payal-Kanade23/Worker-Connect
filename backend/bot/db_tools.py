import os
import json
import psycopg

from psycopg.rows import dict_row
from langchain_core.tools import tool


def create_db_tools(user_id: str, role: str):

    """
    user_id and role MUST come from verified backend authentication,
    never from the model or an untrusted frontend request.
    """

    def query_db(sql: str, params: tuple):
        with psycopg.connect(
            os.environ["DATABASE_URL"],
            row_factory=dict_row
        ) as conn:
            with conn.cursor() as cur:
                cur.execute(sql, params)
                return cur.fetchall()

    @tool
    def user_detail():
        """Get the authenticated user's own information.

    Call this tool when the user asks:
    - What is my name?
    - Give me my details.
    - What is my email or phone number?
    - Show my profile.

    This tool returns details only for the authenticated user.
    Never return passwords or password hashes."""

        print("user_detail tool called")
        print("Authenticated user ID:", user_id)
        print("Authenticated role:", role)
        if role == "worker":
            sql = """
                SELECT
                    u.id,
                    u.name,
                    u.email,
                    u.phone,
                    w.hourly_rate,
                    w.available_from,
                    w.available_to
                FROM users u
                LEFT JOIN worker_profiles w ON w.user_id = u.id
                WHERE u.id = %s AND u.role = %s
            """
        elif role == "customer":
            sql = """
                SELECT
                    u.id,
                    u.name,
                    u.email,
                    u.phone
                FROM users u
                LEFT JOIN customer_profiles c ON c.user_Id = u.id
                WHERE c.user_Id = %s AND u.role = %s
            """
        else:
            return json.dumps({"message": "Unsupported role"})

        rows = query_db(sql, (user_id, role))
        return json.dumps(rows, default=str)

    
    
    @tool
    def list_Worker():
         """List Worker with all Details"""

         rows= query_db(
              """SELECT u.name , u.email , u.phone ,w.hourly_rate, w.available_from, w.available_to FROM users u JOIN worker_profiles w ON u.id = w.user_id  WHERE u.role=%s""",("worker",),
         )
         return json.dumps(rows, default=str)
    

    if role == "worker":

        @tool
        def list_my_customers():
            """List customers associated with this worker through
            non-pending bookings. Return only names and booking details.
            Never return passwords, password hashes, or credentials."""

            rows = query_db(
                """
                SELECT
    br.id AS booking_id,
    br.customer_id,
    br.worker_id,
    br.booking_date,
    br.status,
    cp.id AS profile_id,
    u.id AS user_id,
    u.name,
    u.email,
    u.phone
FROM booking_request br
LEFT JOIN customer_profiles cp
    ON cp.id = br.customer_id
LEFT JOIN users u
    ON u.id = br.customer_id
WHERE br.worker_id = %s;
                """,
                (user_id,)
            )

            return json.dumps(rows, default=str)

        @tool
        def get_my_bookings():
            """Get booking details belonging to the authenticated worker.
            Return booking dates, statuses and amounts only."""

            rows = query_db(
                """
                SELECT
                    br.id AS booking_id,
                    br.worker_id,
                    br.booking_date,
                    br.status,
                    br.total_amount
                    
                FROM booking_request br
                WHERE br.worker_id = %s
                ORDER BY br.booking_date DESC
                LIMIT 20
                """,
                (user_id,)
            )

            return json.dumps(rows, default=str)

        return [list_my_customers, get_my_bookings ,list_Worker , user_detail]

    elif role == "customer":

        @tool
        def get_my_bookings():
            """Get bookings belonging only to the authenticated customer along with customer id."""

            rows = query_db(
                """
                SELECT
                    br.id AS booking_id,
                    br.customer_id,
                    br.booking_date,

                    br.status,
                    br.total_amount
                    
                FROM booking_request br
                WHERE br.customer_id = %s
                ORDER BY br.booking_date DESC
                LIMIT 20
                """,
                (user_id,)
            )

            return json.dumps(rows, default=str)

        return [get_my_bookings , list_Worker, user_detail]

    # No database tools for unrecognized roles.
    return []


