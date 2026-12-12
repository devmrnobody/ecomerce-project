import React from 'react'

function Faqs() {
    
    const faqs = [
        {
            question: "What services do you offer?",
            answer: "We provide end-to-end solutions including UI design, component development, design systems and front-end implementation. Everything is structured to be reusable."
        },
        {
            question: "Can I customize the components and layouts?",
            answer: "Yes, every section is built to be easy to adapt, so you can adjust layouts, content, spacing and styling to match your project."
        },
        {
            question: "Does this work with modern front-end frameworks?",
            answer: "Yes, the patterns are designed to fit smoothly into modern front-end workflows and can be adapted for component-based frameworks."
        },
        {
            question: "Is this suitable for production-ready projects?",
            answer: "Yes, the structure focuses on clean implementation and reusable sections that are practical for real product builds."
        },
        {
            question: "Who is this product best suited for?",
            answer: "It works well for designers, developers, startups and teams that want polished UI sections they can reuse and scale."
        },
        {
            question: "Will I receive updates and improvements over time?",
            answer: "Yes, the system is designed with long-term usability in mind, making it easier to refine, expand and improve over time."
        }
    ];

    const [openIndex, setOpenIndex] = React.useState(0);

    return (
        <>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
                    *{ font-family: "Geist", sans-serif; }
                `}
            </style>

            <div className="px-4 py-16">
                <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-[1fr_1.1fr] md:gap-20">
                    <div className="max-w-md">
                        <div className="flex items-center gap-2">
                            <div className="size-2.5 rounded-full bg-orange-600"></div>
                            <p className="text-base text-slate-800">FAQ</p>
                        </div>

                        <h1 className="mt-7 text-[40px] leading-tight font-medium text-slate-800 max-w-sm">
                            Frequently asked questions about us
                        </h1>

                        <button className="mt-9 flex w-full items-center justify-between gap-4 rounded-2xl bg-orange-500 px-4 py-5 cursor-pointer">
                            <p className="text-left text-base font-medium text-slate-50 max-w-40">
                                Still have questions? Let's talk.
                            </p>
                            <span className="rounded-full bg-white px-10 py-2.5 text-sm text-slate-950 hover:bg-white/95 transition-colors">
                                Schedule a Call
                            </span>
                        </button>
                    </div>

                    <div className="space-y-5">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <div key={index} className="rounded-xl border border-slate-200 hover:border-slate-300 transition-colors p-4">
                                    <button onClick={() => setOpenIndex(isOpen ? -1 : index)} className="flex w-full items-start justify-between gap-4 text-left cursor-pointer" >
                                        <span className="text-base text-slate-800">{faq.question}</span>
                                        <span className="flex size-6.5 shrink-0 items-center justify-center rounded-full bg-orange-500">
                                            {isOpen ? (
                                                <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m12.048 4-8.032 8m0-8 8.032 8" stroke="#fff" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                            ) : (
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.333 8h9.334M8 3.336v9.333" stroke="#fff" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                            )}
                                        </span>
                                    </button>

                                    <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                        <div className="overflow-hidden">
                                            <p className="pt-4 max-w-120 text-sm/6 text-slate-600">{faq.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Faqs
