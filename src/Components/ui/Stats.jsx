import React from 'react'

function Stats() {
    return (
        
        <section className="bg-white w-full px-6 py-24">
            <div className="mx-auto max-w-4xl">
        
                <div className="text-center mb-16">
                    <span className="text-sm font-medium text-zinc-500">
                        Our impact
                    </span>
                    <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
                        Numbers that speak for themselves.
                    </h2>
                    <p className="mt-4 text-sm text-zinc-500">
                        A closer look at what we've achieved together.
                    </p>
                </div>
        
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
        
                    <div>
                        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
                            10K+
                        </h3>
                        <p className="mt-2 text-sm text-zinc-500">
                            Active users
                        </p>
                    </div>
        
                    <div>
                        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
                            250+
                        </h3>
                        <p className="mt-2 text-sm text-zinc-500">
                            Projects completed
                        </p>
                    </div>
        
                    <div>
                        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
                            99.9%
                        </h3>
                        <p className="mt-2 text-sm text-zinc-500">
                            Uptime guarantee
                        </p>
                    </div>
        
                    <div>
                        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
                            24/7
                        </h3>
                        <p className="mt-2 text-sm text-zinc-500">
                            Customer support
                        </p>
                    </div>
        
                </div>
            </div>
        </section>
    );
};

export default Stats
