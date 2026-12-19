interface SectionHeadingProps {
    title: string
}

function SectionHeading({ title }: SectionHeadingProps) {
    return (
        <h2 className="mb-4 border-b border-border pb-2 text-2xl font-bold text-primary">
            {title}
        </h2>
    )
}

export default SectionHeading