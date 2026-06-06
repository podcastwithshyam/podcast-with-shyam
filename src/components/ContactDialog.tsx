"use client"

import React, { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "@/hooks/use-toast"
import { Send, X } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
})

type ContactDialogProps = {
  isOpen: boolean
  onClose: () => void
  type: "guest" | "contact"
}

export function ContactDialog({ isOpen, onClose, type }: ContactDialogProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: type === "guest" ? "Proposal to become a guest" : "General Inquiry",
      message: "",
    },
  })

  // Handle back button to close form
  useEffect(() => {
    if (!isOpen) return;

    // Push a dummy state to history so we can catch the back button
    window.history.pushState({ contactDialogOpen: true }, "");

    const handlePopState = () => {
      // If user presses back, close the dialog
      onClose();
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      // If the dialog was closed by UI (not back button), remove the history entry
      if (window.history.state?.contactDialogOpen) {
        window.history.back();
      }
    };
  }, [isOpen, onClose]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const recipient = "tshyam431@gmail.com";
    const body = `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone}\n\nMessage:\n${values.message}`;
    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoLink;

    toast({
      title: "Opening Email Client",
      description: "We are preparing your message for Shyam.",
      variant: "default",
    })
    
    form.reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[92vw] sm:max-w-[550px] bg-[#0A0A0A] border-white/10 text-white p-0 overflow-hidden rounded-[20px] sm:rounded-[32px] h-fit max-h-[90vh] [&>button]:hidden">
        {/* Big Responsive Close Button (Top Right) */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-[60] w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all duration-300 group active:scale-90"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90" />
        </button>

        <ScrollArea className="w-full h-full max-h-[90vh]">
          <div className="relative p-5 sm:p-8 lg:p-10">
            {/* Atmosphere Background */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
            
            <DialogHeader className="relative z-10 mb-5 sm:mb-8 pr-12">
              <div className="flex items-center gap-2 mb-2 sm:mb-4">
                <div className="w-1 h-1 rounded-full bg-primary" />
                <span className="text-primary text-[8px] sm:text-[10px] font-bold tracking-[0.4em] uppercase">
                  {type === "guest" ? "INVITATION" : "GET IN TOUCH"}
                </span>
              </div>
              <DialogTitle className="text-xl sm:text-3xl lg:text-4xl font-[900] tracking-tight uppercase leading-none">
                {type === "guest" ? "Become A Guest" : "Contact Shyam"}
              </DialogTitle>
              <DialogDescription className="text-white/40 text-[10px] sm:text-sm mt-2 sm:mt-4 leading-relaxed font-medium">
                {type === "guest" 
                  ? "Share your story and expertise with our community."
                  : "Have a question or feedback? Let's talk."}
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 sm:space-y-5 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="space-y-1 sm:space-y-2">
                        <FormLabel className="text-[8px] sm:text-[10px] font-black tracking-[0.2em] uppercase text-white/40">Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your Name" 
                            {...field} 
                            className="bg-white/[0.03] border-white/10 focus:border-primary/50 rounded-xl h-10 sm:h-12 text-[11px] sm:text-sm"
                          />
                        </FormControl>
                        <FormMessage className="text-[8px] sm:text-[10px]" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="space-y-1 sm:space-y-2">
                        <FormLabel className="text-[8px] sm:text-[10px] font-black tracking-[0.2em] uppercase text-white/40">Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your Email" 
                            {...field} 
                            className="bg-white/[0.03] border-white/10 focus:border-primary/50 rounded-xl h-10 sm:h-12 text-[11px] sm:text-sm"
                          />
                        </FormControl>
                        <FormMessage className="text-[8px] sm:text-[10px]" />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem className="space-y-1 sm:space-y-2">
                        <FormLabel className="text-[8px] sm:text-[10px] font-black tracking-[0.2em] uppercase text-white/40">Phone</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="+91 XXXXX XXXXX" 
                            {...field} 
                            className="bg-white/[0.03] border-white/10 focus:border-primary/50 rounded-xl h-10 sm:h-12 text-[11px] sm:text-sm"
                          />
                        </FormControl>
                        <FormMessage className="text-[8px] sm:text-[10px]" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem className="space-y-1 sm:space-y-2">
                        <FormLabel className="text-[8px] sm:text-[10px] font-black tracking-[0.2em] uppercase text-white/40">Subject</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Subject" 
                            {...field} 
                            className="bg-white/[0.03] border-white/10 focus:border-primary/50 rounded-xl h-10 sm:h-12 text-[11px] sm:text-sm"
                          />
                        </FormControl>
                        <FormMessage className="text-[8px] sm:text-[10px]" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="space-y-1 sm:space-y-2">
                      <FormLabel className="text-[8px] sm:text-[10px] font-black tracking-[0.2em] uppercase text-white/40">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us a bit more..." 
                          {...field} 
                          className="bg-white/[0.03] border-white/10 focus:border-primary/50 rounded-xl min-h-[70px] sm:min-h-[100px] text-[11px] sm:text-sm resize-none"
                        />
                      </FormControl>
                      <FormMessage className="text-[8px] sm:text-[10px]" />
                    </FormItem>
                  )}
                />

                <div className="pt-2 sm:pt-4 pb-1 sm:pb-2 flex flex-col gap-3">
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-11 sm:h-14 text-[10px] sm:text-[13px] font-black uppercase tracking-[0.2em] transition-all group shadow-[0_20px_40px_rgba(0,87,255,0.2)]"
                  >
                    Send Message
                    <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Button>

                  {/* Secondary Close Button at bottom */}
                  <Button 
                    type="button"
                    variant="ghost"
                    onClick={onClose}
                    className="w-full text-white/30 hover:text-white hover:bg-white/5 rounded-full h-10 sm:h-12 text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.3em] transition-all"
                  >
                    Close Form
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
