import { useState, FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";

const Index = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      address: formData.get('address'),
      currentInstitution: formData.get('currentInstitution'),
      previousInstitution: formData.get('previousInstitution'),
      bankName: formData.get('bankName'),
      accountNumber: formData.get('accountNumber'),
    };

    try {
      const response = await fetch('https://horribly-destined-tomcat.ngrok-free.app/webhook/f0cd06ac-4b31-4dae-a81d-f782c2e3a609', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Thank you! Your details have been submitted.' });
        (e.target as HTMLFormElement).reset();
      } else {
        setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-card rounded-2xl shadow-xl p-8 md:p-10">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-success-light p-3 rounded-full mb-4">
            <Check className="w-8 h-8 text-success" />
          </div>
          <h1 className="text-3xl font-bold text-card-foreground mb-2">
            Congratulations on the Job!
          </h1>
          <p className="text-muted-foreground">
            Welcome to the team. Please complete this final verification form to get you fully set up in our system.
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Details Section */}
          <div>
            <h2 className="text-2xl font-bold text-card-foreground mb-4">Personal Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-card-foreground mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-card-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-card-foreground mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="address" className="block text-sm font-medium text-card-foreground mb-2">
                  Full Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  required
                  className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
                />
              </div>
            </div>
          </div>

          {/* Work & Education History Section */}
          <div>
            <h2 className="text-2xl font-bold text-card-foreground mb-4">Work & Education History</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="currentInstitution" className="block text-sm font-medium text-card-foreground mb-2">
                  Current Institution
                </label>
                <input
                  type="text"
                  id="currentInstitution"
                  name="currentInstitution"
                  required
                  className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
                />
              </div>

              <div>
                <label htmlFor="previousInstitution" className="block text-sm font-medium text-card-foreground mb-2">
                  Previous Institution
                </label>
                <input
                  type="text"
                  id="previousInstitution"
                  name="previousInstitution"
                  required
                  className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
                />
              </div>
            </div>
          </div>

          {/* Payment Details Section */}
          <div>
            <h2 className="text-2xl font-bold text-card-foreground mb-4">Payment Details (for payroll)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bankName" className="block text-sm font-medium text-card-foreground mb-2">
                  Bank Name
                </label>
                <input
                  type="text"
                  id="bankName"
                  name="bankName"
                  required
                  className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
                />
              </div>

              <div>
                <label htmlFor="accountNumber" className="block text-sm font-medium text-card-foreground mb-2">
                  Account Number
                </label>
                <input
                  type="text"
                  id="accountNumber"
                  name="accountNumber"
                  required
                  className="w-full px-3 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-card text-card-foreground"
                />
              </div>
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
              'Complete Verification'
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
