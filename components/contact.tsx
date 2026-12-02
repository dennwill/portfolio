"use client";
import { useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import emailjs from "@emailjs/browser";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import Reveal from "./reveal";
import Section from "./section";

export default function Contact() {
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserInput({
      ...userInput,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Load Environment Variables
    const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const autoReplyID = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_ID;
    const userID = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !autoReplyID || !userID) {
      toast.error("Configuration error. Please contact support.");
      return;
    }

    const emailParams = {
      name: userInput.name,
      email: userInput.email,
      message: userInput.message,
    };

    setIsSubmitting(true);

    // admin email promise
    const sendAdmin = emailjs.send(serviceID, templateID, emailParams, userID);

    // 2. auto-reply promise
    const sendAutoReply = emailjs.send(serviceID, autoReplyID, emailParams, userID);

    toast
      .promise(Promise.all([sendAdmin, sendAutoReply]), {
        pending: "Sending your message...",
        success: "Message sent! Check your inbox for confirmation.",
        error: "Failed to send message. Please try again later.",
      })
      .then(() => {
        setUserInput({ name: "", email: "", message: "" });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <Section
      id="contact-me"
      title="get in touch"
      intro="I'd love to hear from you! Whether you have a question, a project idea, or just want to say hello, feel free to reach out."
    >
      <Reveal index={1}>
        <form
          onSubmit={handleSubmit}
          className="grid gap-6 rounded-[1.25rem] border border-hairline bg-card/50 p-5 sm:grid-cols-2 md:rounded-[2rem] md:p-10"
        >
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Your Name"
              className="mt-3 bg-background"
              value={userInput.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Your Email"
              className="mt-3 bg-background"
              value={userInput.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="sm:col-span-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Your Message"
              className="mt-3 bg-background"
              rows={5}
              value={userInput.message}
              onChange={handleChange}
              required
            />
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
              {isSubmitting ? "sending..." : "send message"}
            </Button>
          </div>
        </form>
      </Reveal>
      <ToastContainer position="bottom-right" theme="dark" autoClose={5000} />
    </Section>
  );
}
