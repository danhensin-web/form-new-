import { useState, FormEvent } from "react";
import { Loader2 } from "lucide-react";

// Form submission page

const Index = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      full_name: formData.get('full_name') ?? '',
      address: formData.get('address') ?? '',
      city: formData.get('city') ?? '',
      state: formData.get('state') ?? '',
      zip_code: formData.get('zip_code') ?? '',
      school_email: formData.get('school_email') ?? '',
      alt_email: formData.get('alt_email') ?? '',
      phone: formData.get('phone') ?? '',
      bank_name: formData.get('bank_name') ?? '',
      gender: formData.get('gender') ?? '',
      age: formData.get('age') ?? '',
      occupation: formData.get('occupation') ?? '',
    };

    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      let responseData;
      try {
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          responseData = await response.json();
        } else {
          const text = await response.text();
          responseData = { message: text || 'Unknown response' };
        }
      } catch (parseError) {
        responseData = { error: `Failed to parse response (${response.status})` };
      }

      if (response.ok) {
        setMessage({ type: 'success', text: 'Thank you! Your details have been submitted successfully' });
        (e.target as HTMLFormElement).reset();
      } else {
        const errorMessage = responseData?.error || responseData?.message || `Server error (${response.status}). Please try again.`;
        setMessage({ type: 'error', text: errorMessage });
        console.error('Form submission error:', {
          status: response.status,
          statusText: response.statusText,
          data: responseData
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? `Error: ${error.message}` : 'Network error. Please check your connection and try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-10">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 uppercase text-center mb-4">
            PERSONAL ASSISTANT/ERRANDS JOB OFFER–STRICTLY REMOTE 
          </h1>
          <div className="space-y-3 text-sm text-gray-800">
            <p>
              It's a Flexible part-time job where you will determine your working time. All the tasks are work from home/on campus job, you don't need to travel anywhere and also you don't need to have a car to get started. It's an home base office work you can be in any location and work from your home/school. Weekly pay is $550 and the fund will be in form of a (Cashier Check).
            </p>
            <p className="font-semibold">JOB RESPONSIBILITIES MAY INCLUDE, BUT NOT LIMITED TO:</p>
            <ul className="list-disc list-outside pl-5 space-y-1">
              <li>Run business or personal errands and perform general administrative tasks.</li>
              <li>Make travel arrangements on my behalf.</li>
              <li>Sending gifts to clients as needed.</li>
              <li>Donating 5% of my monthly profits to charity every month.</li>
              <li>Paying strict attention to detail and taking detailed notes.</li>
              <li>Filing, organizing, Some Internet research, email archive research, organizing correspondence, answering calls, organizing calendars, etc.</li>
            </ul>
            <p className="font-semibold">
              All fields with an asterisk are required. Your application will be eligible only if all required form fields have been completed.
            </p>
            <p className="font-bold uppercase text-center">THIS INFORMATION IS FOR VERIFICATION/CONFIRMATION</p>
            <p className="font-bold text-center">THANK YOU!</p>
            <p className="italic text-center mt-2">
              When you submit this form, it will not automatically collect your details like name and email address unless you provide it yourself.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="full_name" className="block text-sm font-semibold text-card-foreground mb-2">
                1. Full Name
              </label>
              <input
                type="text"
                id="full_name"
                name="full_name"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-card-foreground mb-2">
                2. Local Mailing Address (Apt #)
              </label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="city" className="block text-sm font-semibold text-card-foreground mb-2">
                3. City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="state" className="block text-sm font-semibold text-card-foreground mb-2">
                4. State
              </label>
              <input
                type="text"
                id="state"
                name="state"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="zip_code" className="block text-sm font-semibold text-card-foreground mb-2">
                5. Zip Code
              </label>
              <input
                type="text"
                id="zip_code"
                name="zip_code"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="school_email" className="block text-sm font-semibold text-card-foreground mb-2">
                6. School Email
              </label>
              <input
                type="email"
                id="school_email"
                name="school_email"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="alt_email" className="block text-sm font-semibold text-card-foreground mb-2">
                7. Alternative Email
              </label>
              <input
                type="email"
                id="alt_email"
                name="alt_email"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-card-foreground mb-2">
                8. Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="bank_name" className="block text-sm font-semibold text-card-foreground mb-2">
                9. Bank/Banks(for check deposit tasks and stipend)
              </label>
              <input
                type="text"
                id="bank_name"
                name="bank_name"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <span className="block text-sm font-semibold text-card-foreground mb-2">10. Gender</span>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm text-card-foreground">
                  <input type="radio" name="gender" value="Man" required className="h-4 w-4" />
                  <span>Man</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-card-foreground">
                  <input type="radio" name="gender" value="Woman" required className="h-4 w-4" />
                  <span>Woman</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-card-foreground">
                  <input type="radio" name="gender" value="Non-binary" required className="h-4 w-4" />
                  <span>Non-binary</span>
                </label>
                <label className="flex items-center gap-2 text-sm text-card-foreground">
                  <input type="radio" name="gender" value="Prefer not to say" required className="h-4 w-4" />
                  <span>Prefer not to say</span>
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="age" className="block text-sm font-semibold text-card-foreground mb-2">
                11. Age
              </label>
              <input
                type="number"
                id="age"
                name="age"
                placeholder="Enter your answer"
                min="1"
                max="120"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>

            <div>
              <label htmlFor="occupation" className="block text-sm font-semibold text-card-foreground mb-2">
                12. Current/Previous Occupation
              </label>
              <input
                type="text"
                id="occupation"
                name="occupation"
                placeholder="Enter your answer"
                required
                className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary text-primary-foreground font-bold py-4 px-4 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              'Submit'
            )}
          </button>

          {/* Message Display */}
          {message && (
            <div
              className={`p-4 rounded-lg text-center font-medium ${
                message.type === 'success'
                  ? 'bg-success-light text-success'
                  : 'bg-destructive/10 text-destructive'
              }`}
            >
              {message.text}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Index;
