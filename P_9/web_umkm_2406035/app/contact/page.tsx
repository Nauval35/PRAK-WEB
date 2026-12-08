"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Pada aplikasi nyata, kirim ke backend atau layanan email
    alert("Terima kasih telah menghubungi kami! Kami akan segera membalas pesan Anda.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="flex flex-col items-center justify-center py-16 px-6">
      <div className="max-w-4xl mx-auto w-full">
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-white text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          HUBUNGI KAMI
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-white">Hubungi Kami</h2>
            <p className="text-titanium-silver">
              Ada pertanyaan tentang sebuah karya, keramikan kami, atau ketersediaan? Kami
              siap membantu.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="grid size-10 place-items-center rounded-full bg-midnight-blue/50">
                  <Mail className="text-aurora-cyan size-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Email
                  </p>
                  <p className="text-white">inquiries@obsidianedge.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="grid size-10 place-items-center rounded-full bg-midnight-blue/50">
                  <Phone className="text-aurora-cyan size-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Telepon
                  </p>
                  <p className="text-white">+62 21 1234 5678</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="grid size-10 place-items-center rounded-full bg-midnight-blue/50">
                  <MapPin className="text-aurora-cyan size-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Bengkel
                  </p>
                  <p className="text-white">
                   Jl. Pandu 123, Menteng
                    <br />
                    Jakarta Pusat, Indonesia 10340
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="grid size-10 place-items-center rounded-full bg-midnight-blue/50">
                  <Clock className="text-aurora-cyan size-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Jam Operasional
                  </p>
                  <p className="text-white">
                    Senin – Sabtu: 10.00 – 20.00 WIB
                    <br />
                    Minggu: Dengan janji
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
              >
                Nama
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full bg-midnight-blue/30 border border-input rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-primary outline-none"
                placeholder="Nama Anda"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full bg-midnight-blue/30 border border-input rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-primary outline-none"
                placeholder="email@anda.com"
              />
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
              >
                Subjek
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full bg-midnight-blue/30 border border-input rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-primary outline-none"
                placeholder="Ada yang bisa kami bantu?"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2"
              >
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                required
                className="w-full bg-midnight-blue/30 border border-input rounded-lg px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-primary outline-none resize-none"
                placeholder="Tuliskan pertanyaan Anda..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-aurora-cyan text-obsidian-black font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              Kirim Pesan
            </button>
          </motion.form>
        </div>
      </div>
    </main>
  );
}