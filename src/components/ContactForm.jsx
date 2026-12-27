import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from './Button';
import {
  contactEmail,
  emailHref,
  formSubmitEndpoint,
  primaryWhatsAppUrl,
} from '../data/contact';

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [status, setStatus] = useState('idle');

  const isSending = status === 'sending';
  const isSuccess = status === 'success';
  const isError = status === 'error';

  const onSubmit = async (data) => {
    setStatus('sending');
    try {
      const response = await fetch(formSubmitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          _replyto: data.email,
          _subject: `New website enquiry: ${data.subject}`,
          _template: 'table',
          _captcha: 'false',
          _honey: data._honey || '',
        }),
      });
      const result = await response.json().catch(() => null);
      const accepted = response.ok && result && String(result.success) === 'true';

      if (!accepted) {
        throw new Error((result && result.message) || 'The message could not be sent.');
      }

      setStatus('success');
      toast.success('Message sent successfully! We will get back to you soon.');
      reset();
      setTimeout(() => {
        setStatus((current) => (current === 'success' ? 'idle' : current));
      }, 4000);
    } catch {
      setStatus('error');
      toast.error('Message could not be sent. Please email us directly.');
    }
  };

  const inputClasses = 'w-full px-5 py-3.5 rounded-2xl border border-brand-border bg-brand-bg focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all duration-300 text-sm text-gray-700 placeholder-gray-400';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register('_honey')}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <input
            {...register('name', { required: 'Name is required' })}
            placeholder="Your Name"
            autoComplete="name"
            className={inputClasses}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.name.message}</p>}
        </div>
        <div>
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
            })}
            type="email"
            placeholder="Your Email"
            autoComplete="email"
            className={inputClasses}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <input
          {...register('subject', { required: 'Subject is required' })}
          placeholder="Subject"
          className={inputClasses}
        />
        {errors.subject && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.subject.message}</p>}
      </div>
      <div>
        <textarea
          {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Message must be at least 10 characters' } })}
          rows={5}
          placeholder="Your Message"
          className={`${inputClasses} resize-none`}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{errors.message.message}</p>}
      </div>
      <Button
        type="submit"
        variant="secondary"
        size="lg"
        disabled={isSending || isSuccess}
        className="w-full"
      >
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.span
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Sent!
            </motion.span>
          ) : isSending ? (
            <motion.span
              key="sending"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending...
            </motion.span>
          ) : (
            <motion.span
              key="send"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              Send Message
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
      {isError && (
        <p
          role="alert"
          className="text-sm text-gray-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 leading-relaxed"
        >
          The message could not be sent right now. Please email{' '}
          <a href={emailHref} className="font-semibold text-brand-blue underline break-all">
            {contactEmail}
          </a>{' '}
          or{' '}
          <a
            href={primaryWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-blue underline"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  );
}
