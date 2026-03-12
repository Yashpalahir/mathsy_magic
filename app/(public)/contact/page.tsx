import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function ContactPage() {
  return (
    <div className="pb-24">
      <section className="pt-24 pb-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Have questions about our courses or the platform? 
            Our team is here to help you.
          </p>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#1E3A8A] shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email Us</h4>
                  <p className="text-gray-500 text-sm">hello@mathsy.com</p>
                  <p className="text-gray-500 text-sm">support@mathsy.com</p>
                </div>
              </Card>
              <Card className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-[#F97316] shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Call Us</h4>
                  <p className="text-gray-500 text-sm">+91 98765-43210</p>
                  <p className="text-gray-500 text-sm">Mon - Sat, 9am - 7pm</p>
                </div>
              </Card>
              <Card className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Our Location</h4>
                  <p className="text-gray-500 text-sm">123 Education Hub, Sector 5,</p>
                  <p className="text-gray-500 text-sm">Gurugram, HR 122001</p>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="lg:col-span-2 p-10 md:p-16">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Full Name" placeholder="John Doe" required />
                  <Input label="Email Address" type="email" placeholder="john@example.com" required />
                </div>
                <Input label="Subject" placeholder="Inquiry about Class 12 Course" required />
                <Textarea label="Your Message" placeholder="Tell us how we can help..." required />
                <Button size="lg" className="w-full md:w-auto h-14 px-10 text-lg">
                  Send Message <Send className="ml-2" size={20} />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
