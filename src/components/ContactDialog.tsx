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

  // Update default subject when type changes
  useEffect(() => {
    form.setValue("subject", type === "guest" ? "Proposal to become a guest" : "General Inquiry");
  }, [type, form]);

  // Handle back button to close form
  useEffect(() => {
    if (!isOpen) return;

    // Push a custom state to the history
    const stateId = "contact-dialog-active";
    window.history.pushState({ stateId }, "");

    const handlePopState = (e: PopStateEvent) => {
      // Close the dialog if the user navigated back
      onClose();
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      // If the component unmounts OR isOpen becomes false but the state is still in history (user clicked X or submit)
      // then we must remove the custom history state to avoid breaking future "back" actions.
      if (window.history.state?.stateId === stateId) {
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
      <DialogContent className="w-[94vw] sm:max-w-[600px] bg-[#0A0A0A] border-white/10 text-white p-0 overflow-hidden rounded-[24px] sm:rounded-[40px] h-fit max-h-[92vh] [&>button]:hidden shadow-2xl">
        
        {/* BIG SENSITIVE CLOSE BUTTON */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 z-[70] w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all duration-300 group active:scale-90 touch-none shadow-lg"
          aria-label="Close dialog"
        >
          <X className="w-6 h-6 transition-transform duration-500 group-hover:rotate-90" />
        </button>

        <ScrollArea className="w-full h-full max-h-[92vh]">
          <div className="relative p-6 sm:p-10 lg:p-12">
            {/* Visual Flair */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-80 h-80 bg-primary/20 rounded-full blur-[100px] pointer-events-none opacity-50" />
            
            <DialogHeader className="relative z-10 mb-8 sm:mb-12 pr-14">
              <div className="flex items-center gap-2 mb-3 sm:mb-5">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-primary text-[10px] sm:text-[11px] font-black tracking-[0.5em] uppercase">
                  {type === "guest" ? "INVITATION" : "CONNECT"}
                </span>
              </div>
              <DialogTitle className="text-2xl sm:text-4xl lg:text-5xl font-[900] tracking-tight uppercase leading-none mb-4">
                {type === "guest" ? "Become A Guest" : "Contact Shyam"}
              </DialogTitle>
              <DialogDescription className="text-white/50 text-xs sm:text-base leading-relaxed font-medium">
                {type === "guest" 
                  ? "Share your unique story and expertise with our community."
                  : "Have feedback or a specific inquiry? We're listening."}
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="space-y-1 sm:space-y-2">
                        <FormLabel className="text-[9px] sm:text-[11px] font-black tracking-[0.2em] uppercase text-white/30 ml-1">Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="John Doe" 
                            {...field} 
                            className="bg-white/[0.04] border-white/10 focus:border-primary/50 rounded-2xl h-11 sm:h-14 text-sm sm:text-base px-4 sm:px-5 transition-all"
                          />
                        </FormControl>
                        <FormMessage className="text-[10px] ml-1" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="space-y-1 sm:space-y-2">
                        <FormLabel className="text-[9px] sm:text-[11px] font-black tracking-[0.2em] uppercase text-white/30 ml-1">Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="john@example.com" 
                            {...field} 
                            className="bg-white/[0.04] border-white/10 focus:border-primary/50 rounded-2xl h-11 sm:h-14 text-sm sm:text-base px-4 sm:px-5 transition-all"
                          />
                        </FormControl>
                        <FormMessage className="text-[10px] ml-1" />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem className="space-y-1 sm:space-y-2">
                        <FormLabel className="text-[9px] sm:text-[11px] font-black tracking-[0.2em] uppercase text-white/30 ml-1">Phone</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="+91 00000 00000" 
                            {...field} 
                            className="bg-white/[0.04] border-white/10 focus:border-primary/50 rounded-2xl h-11 sm:h-14 text-sm sm:text-base px-4 sm:px-5 transition-all"
                          />
                        </FormControl>
                        <FormMessage className="text-[10px] ml-1" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem className="space-y-1 sm:space-y-2">
                        <FormLabel className="text-[9px] sm:text-[11px] font-black tracking-[0.2em] uppercase text-white/30 ml-1">Subject</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Reason for contact" 
                            {...field} 
                            className="bg-white/[0.04] border-white/10 focus:border-primary/50 rounded-2xl h-11 sm:h-14 text-sm sm:text-base px-4 sm:px-5 transition-all"
                          />
                        </FormControl>
                        <FormMessage className="text-[10px] ml-1" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="space-y-1 sm:space-y-2">
                      <FormLabel className="text-[9px] sm:text-[11px] font-black tracking-[0.2em] uppercase text-white/30 ml-1">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="What would you like to share?" 
                          {...field} 
                          className="bg-white/[0.04] border-white/10 focus:border-primary/50 rounded-2xl min-h-[100px] sm:min-h-[140px] text-sm sm:text-base p-4 sm:p-5 resize-none transition-all"
                        />
                      </FormControl>
                      <FormMessage className="text-[10px] ml-1" />
                    </FormItem>
                  )}
                />

                <div className="pt-4 sm:pt-8 pb-4 flex flex-col gap-4">
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-12 sm:h-16 text-xs sm:text-base font-black uppercase tracking-[0.3em] transition-all group shadow-[0_20px_40px_rgba(0,87,255,0.25)]"
                  >
                    Send Message
                    <Send className="w-4 h-4 sm:w-5 sm:h-5 ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Button>

                  <Button 
                    type="button"
                    variant="ghost"
                    onClick={onClose}
                    className="w-full text-white/20 hover:text-white/60 hover:bg-white/5 rounded-full h-11 sm:h-14 text-[10px] sm:text-xs font-bold uppercase tracking-[0.4em] transition-all"
                  >
                    Cancel & Close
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
