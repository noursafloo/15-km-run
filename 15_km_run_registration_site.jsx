import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, MapPin, Users, Lock, Footprints, CheckCircle2, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function RunRegistrationSite() {
  const [eventInfo, setEventInfo] = useState({
    date: "To be announced",
    time: "To be announced",
    location: "Cairo — exact meeting point soon",
    distance: "15 km",
    pace: "Friendly pace — we start together and finish together",
  });

  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    experience: "Beginner",
    note: "",
  });

  const [participants, setParticipants] = useState([
    {
      id: 1,
      name: "Nour Saflo",
      phone: "Organizer",
      age: "",
      experience: "Organizer",
      note: "Event host",
      joinedAt: new Date().toLocaleString(),
    },
  ]);

  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCode, setAdminCode] = useState("");
  const [message, setMessage] = useState("");

  const adminPassword = "RUN15";

  const totalPeople = useMemo(() => participants.length, [participants]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setMessage("Please add your name and phone number.");
      return;
    }

    const alreadyRegistered = participants.some(
      (p) => p.name.toLowerCase().trim() === form.name.toLowerCase().trim() && p.phone.trim() === form.phone.trim()
    );

    if (alreadyRegistered) {
      setMessage("You are already registered.");
      return;
    }

    setParticipants((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...form,
        joinedAt: new Date().toLocaleString(),
      },
    ]);

    setForm({ name: "", phone: "", age: "", experience: "Beginner", note: "" });
    setMessage("Registered successfully. See you on the run!");
  }

  function loginAdmin(e) {
    e.preventDefault();
    if (adminCode === adminPassword) {
      setIsAdmin(true);
      setAdminCode("");
      setMessage("Admin list unlocked.");
    } else {
      setMessage("Wrong admin code.");
    }
  }

  function removeParticipant(id) {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <section className="relative overflow-hidden border-b border-zinc-100 bg-gradient-to-b from-white via-zinc-50 to-white">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-zinc-100 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm shadow-sm">
                <Footprints className="h-4 w-4" />
                Community 15km Run
              </div>

              <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-950 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-sm">
                Directed by COACH NOUR SAFLO
              </div>
            </div>
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">
              Run 15km together.
              <span className="block text-zinc-500">No pressure. Just movement.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 md:text-lg">
              Join the group run, meet new people, and challenge yourself with a clean 15km route. Register below and your name will be added to the event list.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#register">
                <Button className="rounded-2xl bg-zinc-950 px-6 py-6 text-white hover:bg-zinc-800">Register now</Button>
              </a>
              <a href="#details">
                <Button variant="outline" className="rounded-2xl border-zinc-200 bg-white px-6 py-6 text-zinc-950 hover:bg-zinc-50">See details</Button>
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <Card className="rounded-[2rem] border-zinc-200 bg-white shadow-xl shadow-zinc-100">
              <CardContent className="p-7">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-zinc-400">Distance</p>
                    <h2 className="text-5xl font-black">15km</h2>
                  </div>
                  <div className="rounded-full bg-zinc-950 p-4 text-white">
                    <Users className="h-7 w-7" />
                  </div>
                </div>
                <div className="grid gap-3 text-sm">
                  <InfoRow icon={<CalendarDays />} label="Date" value={eventInfo.date} />
                  <InfoRow icon={<Clock />} label="Time" value={eventInfo.time} />
                  <InfoRow icon={<MapPin />} label="Location" value={eventInfo.location} />
                </div>
                <div className="mt-6 rounded-3xl bg-zinc-50 p-5">
                  <p className="text-sm text-zinc-500">Registered runners</p>
                  <p className="text-4xl font-black">{totalPeople}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <main className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[0.95fr_1.05fr]">
        <section id="details" className="space-y-5">
          <Card className="rounded-[2rem] border-zinc-200 bg-white shadow-sm">
            <CardContent className="p-7">
              <h2 className="text-2xl font-black">Event details</h2>
              <div className="mt-5 grid gap-3">
                <Detail label="Distance" value={eventInfo.distance} />
                <Detail label="Pace" value={eventInfo.pace} />
                <Detail label="Bring" value="Water, comfortable running shoes, and good energy" />
                <Detail label="Level" value="Open for all levels, but you should be comfortable jogging" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-zinc-200 bg-zinc-950 text-white shadow-sm">
            <CardContent className="p-7">
              <h2 className="text-2xl font-black">For the organizer</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-300">
                Admin code is <span className="font-bold text-white">RUN15</span>. After entering it, only you can see the full list of people who registered on this page.
              </p>
            </CardContent>
          </Card>
        </section>

        <section id="register">
          <Card className="rounded-[2rem] border-zinc-200 bg-white shadow-xl shadow-zinc-100">
            <CardContent className="p-7">
              <h2 className="text-2xl font-black">Register for the run</h2>
              <p className="mt-2 text-sm text-zinc-500">Add your info and your name will be saved to the list.</p>

              <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                <Input label="Full name" name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
                <Input label="Phone / WhatsApp" name="phone" value={form.phone} onChange={handleChange} placeholder="Your number" />
                <Input label="Age" name="age" value={form.age} onChange={handleChange} placeholder="Optional" />

                <label className="grid gap-2 text-sm font-semibold text-zinc-800">
                  Running level
                  <select
                    name="experience"
                    value={form.experience}
                    onChange={handleChange}
                    className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-zinc-950"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </label>

                <label className="grid gap-2 text-sm font-semibold text-zinc-800">
                  Note
                  <textarea
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    placeholder="Anything we should know?"
                    className="min-h-24 rounded-2xl border border-zinc-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-zinc-950"
                  />
                </label>

                <Button type="submit" className="rounded-2xl bg-zinc-950 py-6 text-white hover:bg-zinc-800">
                  <CheckCircle2 className="mr-2 h-5 w-5" />
                  Join the list
                </Button>
              </form>

              {message && <p className="mt-4 rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-700">{message}</p>}
            </CardContent>
          </Card>
        </section>
      </main>

      <section className="mx-auto max-w-6xl px-5 pb-14">
        <Card className="rounded-[2rem] border-zinc-200 bg-white shadow-sm">
          <CardContent className="p-7">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black">Participants list</h2>
                <p className="mt-1 text-sm text-zinc-500">Visible only after entering the admin code.</p>
              </div>

              {!isAdmin ? (
                <form onSubmit={loginAdmin} className="flex gap-2">
                  <input
                    value={adminCode}
                    onChange={(e) => setAdminCode(e.target.value)}
                    placeholder="Admin code"
                    type="password"
                    className="w-36 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-950"
                  />
                  <Button className="rounded-2xl bg-zinc-950 px-5 text-white hover:bg-zinc-800">
                    <Lock className="mr-2 h-4 w-4" />
                    Unlock
                  </Button>
                </form>
              ) : (
                <Button variant="outline" onClick={() => setIsAdmin(false)} className="rounded-2xl border-zinc-200 bg-white">
                  Lock list
                </Button>
              )}
            </div>

            {isAdmin ? (
              <div className="mt-6 overflow-hidden rounded-3xl border border-zinc-200">
                <div className="grid grid-cols-6 bg-zinc-50 px-4 py-3 text-xs font-bold uppercase tracking-wide text-zinc-500">
                  <span>Name</span>
                  <span>Phone</span>
                  <span>Age</span>
                  <span>Level</span>
                  <span>Note</span>
                  <span>Action</span>
                </div>
                {participants.map((p) => (
                  <div key={p.id} className="grid grid-cols-6 items-center gap-2 border-t border-zinc-100 px-4 py-4 text-sm">
                    <span className="font-semibold">{p.name}</span>
                    <span className="text-zinc-600">{p.phone}</span>
                    <span className="text-zinc-600">{p.age || "—"}</span>
                    <span className="text-zinc-600">{p.experience}</span>
                    <span className="text-zinc-600">{p.note || "—"}</span>
                    <button
                      onClick={() => removeParticipant(p.id)}
                      className="inline-flex w-fit items-center gap-1 rounded-xl border border-zinc-200 px-3 py-2 text-xs hover:bg-zinc-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-3xl bg-zinc-50 p-8 text-center text-zinc-500">
                Enter the admin code to view registered people.
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-zinc-100 bg-white p-4">
      <div className="text-zinc-500 [&>svg]:h-5 [&>svg]:w-5">{icon}</div>
      <div>
        <p className="text-xs text-zinc-400">{label}</p>
        <p className="font-semibold text-zinc-800">{value}</p>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="rounded-3xl border border-zinc-100 bg-zinc-50 p-4">
      <p className="text-xs uppercase tracking-wide text-zinc-400">{label}</p>
      <p className="mt-1 font-semibold text-zinc-800">{value}</p>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-zinc-800">
      {label}
      <input
        {...props}
        className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-zinc-950"
      />
    </label>
  );
}
