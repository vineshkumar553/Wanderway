function DestinationCard({ destination }) {
    return (
        <article className="group h-full overflow-hidden rounded-2xl border border-[#D9E4E9] bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#202C35]/10">
            {/* Image */}
            <div className="relative h-[340px] w-full overflow-hidden rounded-t-2xl">

                <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#14232D]/80 via-[#14232D]/10 to-transparent" />

                <span className="absolute left-6 top-6 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#315C75]">
                    {destination.category}
                </span>

                <div className="absolute bottom-7 left-7 right-7">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                        {destination.country} · {destination.region}
                    </p>

                    <h2 className="font-serif text-4xl text-white sm:text-5xl">
                        {destination.name}
                    </h2>
                </div>

                <span className="absolute bottom-8 right-7 text-2xl text-white transition-transform duration-300 group-hover:translate-x-2">
                    →
                </span>

            </div>

            {/* Details */}
            <div className="border-b border-[#D9E4E9] px-6 py-6 sm:px-7">

                <p className="mb-6 text-sm leading-7 text-[#697780]">
                    {destination.description}
                </p>

                <div className="flex items-center justify-between border-t border-[#D9E4E9] pt-5">

                    <div>
                        <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#89959C]">
                            Best Time To Visit
                        </p>

                        <p className="text-xs font-medium text-[#202C35]">
                            {destination.bestTime}
                        </p>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#315C75]">
                        EXPLORE
                    </span>

                </div>
            </div>

        </article>
    )
}

export default DestinationCard