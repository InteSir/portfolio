
type SectionHeadingProps ={
    children: React.ReactNode
}
export default function SectionHeading({children}:SectionHeadingProps) {
  return (

    <h2 className="text-5xl  lg:text-7xl leading-relaxed  capitalize mb-[2.5rem] text-center tracking-tight font-medium dark:text-[#f3eee6] font-bebas dark:first-letter:text-[#ff9e64]">{children}</h2>

  )
}
