import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Service } from '../../Dashboard/api/dashboard.api';
import { getService, getSlots} from '../api/bookRequest.api';
import type { Slots } from '../api/bookRequest.api';
import { createBooking } from '../api/bookRequest.api';
import toast from 'react-hot-toast';
function BookRequest() {
  const { workerId } = useParams();

  const [service, setService] = useState<Service[]>([]);
  const [hourlyRate, setHourlyRate] = useState<number>(0);
  const [slot, setSlot] = useState<Slots[]>([]);

  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<number | null>(null);
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchService = async () => {
    try {
      const res = await getService(workerId!);
      setService(res.data);
    } catch (error) {
      console.log('Error:', error);
    }
  };

  const fetchSlots = async (selectedDate: string) => {
    try {
      const res = await getSlots(workerId!, selectedDate);
      setHourlyRate(res.data.hourly_rate);
      setSlot(res.data.slots);
      
    } catch (error:any) {
      console.log('Error:', error);
      toast.error("Error:",error)
    }
  };

  useEffect(() => {
    fetchService();
    
  }, []);
  useEffect(() => {
  if (date) fetchSlots(date); // only fetch slots once a date is picked
}, [date]);
  const navigate = useNavigate()

 

  const availableToAdd = useMemo(
    () => service.filter(s => !selectedServices.some(sel => sel.id === s.id)),
    [service, selectedServices]
  );

  const addService = (s: Service) => {
    setSelectedServices(prev => [...prev, s]);
    setDropdownOpen(false);
  };

  const removeService = (id: string) => {
    setSelectedServices(prev => prev.filter(s => s.id !== id));
  };

  const estimatedTotal = hourlyRate * 2;
  const todayStr = new Date().toISOString().split('T')[0];

  const canSubmit =
    selectedServices.length > 0 && selectedSlotId !== null && date !== '' && !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !workerId || selectedSlotId === null) return;

    setSubmitting(true);
    setError(null);
    try {
      const res = await createBooking({
        workerId,
        bookingDate:date,
        timeSlotId: selectedSlotId,
        serviceIds: selectedServices.map(s => s.id),
        description,
      });
      toast.success(res.message)
    

      // navigate(`/bookings/${res.bookingId}`);
    } catch (error: any) {
       
         setError(`Something went wrong sending your request.${error.response?.data?.message }`);
         toast.error(error.response?.data.message)
        fetchSlots(date);
        setSelectedSlotId(null);
    
       
      
    } finally {
      setSubmitting(false);
    }
  };

  

return (
  <div className="min-h-screen bg-[#F0FAF9] flex flex-col items-center px-4 py-8 sm:px-6 sm:py-12 font-sans text-[#244746]">

    {/* Back Button */}
    <div className="w-full max-w-2xl mb-5">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 rounded-lg border border-[#BFE5DF] bg-white px-4 py-2 text-sm font-medium text-[#267D75] transition hover:bg-[#E5F5F2] hover:border-[#0D9488]"
      >
        ← Back
      </button>
    </div>

    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl overflow-visible rounded-2xl border border-[#CDEAE5] bg-white shadow-xl shadow-[#0D9488]/5"
    >

      {/* Top Accent */}
      <div className="h-1.5 rounded-t-2xl bg-[#0D9488]" />

      <div className="flex flex-col gap-7 p-5 sm:p-8">

        {/* Header */}
        <header className="border-b border-[#E0F0ED] pb-6">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E5F5F2] px-3 py-1.5 text-xs font-semibold text-[#0D9488]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
            SERVICE BOOKING
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#244746] sm:text-3xl">
            Request this worker
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-[#72918D]">
            Tell us what you need, choose a convenient time, and send your service request.
          </p>
        </header>

        {/* Services */}
        <section className="flex flex-col gap-3">
          <label className="text-sm font-semibold text-[#315B57]">
            Services needed
          </label>

          <div className="flex flex-wrap items-center gap-2">
            {selectedServices.map(s => (
              <span
                key={s.id}
                className="inline-flex items-center gap-2 rounded-full border border-[#A9DDD4] bg-[#E5F5F2] py-1.5 pl-3.5 pr-2 text-sm font-medium text-[#0D766C]"
              >
                {s.name}

                <button
                  type="button"
                  onClick={() => removeService(s.id)}
                  aria-label={`Remove ${s.name}`}
                  className="rounded-full px-1.5 py-0.5 text-base leading-none text-[#0D9488] transition hover:bg-[#BFE5DF] hover:text-[#075E56]"
                >
                  ×
                </button>
              </span>
            ))}

            {/* Add Service */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(o => !o)}
                disabled={availableToAdd.length === 0}
                className="rounded-full border border-dashed border-[#73BDB2] px-3.5 py-1.5 text-sm font-medium text-[#0D9488] transition hover:border-[#0D9488] hover:bg-[#E5F5F2] disabled:cursor-not-allowed disabled:opacity-40"
              >
                + Add service
              </button>

              {dropdownOpen && availableToAdd.length > 0 && (
                <ul className="absolute left-0 top-[calc(100%+8px)] z-20 max-h-56 min-w-[210px] list-none overflow-y-auto rounded-xl border border-[#CDEAE5] bg-white p-1.5 shadow-xl">
                  {availableToAdd.map(s => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => addService(s)}
                        className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-[#315B57] transition hover:bg-[#E5F5F2] hover:text-[#0D9488]"
                      >
                        {s.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {selectedServices.length === 0 && (
            <p className="text-xs text-[#829B97]">
              Select at least one service to continue.
            </p>
          )}
        </section>

        {/* Date */}
        <section className="flex flex-col gap-3">
          <label htmlFor="book-date" className="text-sm font-semibold text-[#315B57]">
            Select date
          </label>

          <input
            id="book-date"
            type="date"
            min={todayStr}
            value={date}
            onChange={e => {
              setDate(e.target.value);
              setSelectedSlotId(null);
            }}
            required
            className="w-full rounded-xl border border-[#CDEAE5] bg-white px-4 py-3 text-sm text-[#244746] outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15 sm:w-fit"
          />
        </section>

        {/* Time Slots */}
        <section className="flex flex-col gap-3">
          <div>
            <label className="text-sm font-semibold text-[#315B57]">
              Available time slots
            </label>
            <p className="mt-1 text-xs text-[#829B97]">
              Choose a convenient time for your service.
            </p>
          </div>

          {!date ? (
            <div className="rounded-xl border border-dashed border-[#CDEAE5] bg-[#F7FCFB] p-5 text-center">
              <p className="text-sm text-[#829B97]">
                Select a date to see available slots.
              </p>
            </div>
          ) : slot.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#CDEAE5] bg-[#F7FCFB] p-5 text-center">
              <p className="text-sm text-[#829B97]">
                No slots configured for this worker.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {slot.map(s => {
                const isBusy = s.status === "busy";
                const isSelected = selectedSlotId === s.timeSlotId;

                return (
                  <button
                    type="button"
                    key={s.timeSlotId}
                    disabled={isBusy}
                    onClick={() => setSelectedSlotId(s.timeSlotId)}
                    className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border px-3 py-3.5 text-sm font-semibold transition duration-200
                      ${
                        isSelected
                          ? "border-[#0D9488] bg-[#0D9488] text-white shadow-md shadow-[#0D9488]/20"
                          : isBusy
                          ? "cursor-not-allowed border-[#E5ECEA] bg-[#F5F8F7] text-[#A7B8B4]"
                          : "border-[#CDEAE5] bg-white text-[#315B57] hover:border-[#0D9488] hover:bg-[#E5F5F2] hover:text-[#0D9488]"
                      }`}
                  >
                    {s.label}

                    {isSelected && (
                      <span className="text-[10px] font-medium text-white/90">
                        SELECTED
                      </span>
                    )}

                    {isBusy && (
                      <span className="text-[10px] font-medium text-[#C65D58]">
                        BOOKED
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Pricing */}
          {hourlyRate > 0 && (
            <div className="flex flex-col gap-2 rounded-xl border border-[#CDEAE5] bg-[#F0FAF9] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-[#829B97]">Hourly rate</p>
                <p className="mt-1 text-sm font-semibold text-[#315B57]">
                  ₹{hourlyRate}/hr
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-xs text-[#829B97]">Estimated total</p>
                <p className="mt-1 text-xl font-bold text-[#0D9488]">
                  ₹{estimatedTotal}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Description */}
        <section className="flex flex-col gap-3">
          <label htmlFor="book-desc" className="text-sm font-semibold text-[#315B57]">
            Describe the work
          </label>

          <textarea
            id="book-desc"
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="What needs doing? Share any details the worker should know before accepting your request."
            rows={4}
            className="w-full resize-y rounded-xl border border-[#CDEAE5] bg-white p-4 text-sm text-[#244746] outline-none transition placeholder:text-[#9BB2AE] focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/15"
          />

          <p className="text-xs text-[#829B97]">
            Providing more details helps the worker understand your requirements.
          </p>
        </section>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Submit */}
        <div className="border-t border-[#E0F0ED] pt-6">
          <button
            type="submit"
            disabled={!canSubmit}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0D9488]/15 transition duration-200 hover:bg-[#0F766E] hover:shadow-[#0D9488]/25 disabled:cursor-not-allowed disabled:bg-[#B8D4CF] disabled:text-white disabled:shadow-none"
          >
            {submitting ? "Sending request..." : "Send booking request →"}
          </button>

          <p className="mt-3 text-center text-xs text-[#829B97]">
            Your request will be sent to the selected worker for approval.
          </p>
        </div>

      </div>
    </form>
  </div>
  
);

}
export default BookRequest;