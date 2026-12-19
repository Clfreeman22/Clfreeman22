import type { Employer } from "../types/employer"

interface EmployerEntryProps {
    employer: Employer
}

function EmployerEntry({ employer }: EmployerEntryProps) {
    return (
        <div className="mb-6">
            <div className="flex flex-col gap-2 sm:flex-row sm-justify-between">
                <div>
                    <h3 className="text-xl font-semibold text-primary">
                        {employer.title}
                    </h3>
                    <p className="font-medium">
                        {employer.company}
                    </p>
                    <p className="text-sm text-muted">
                        {employer.location}
                    </p>
                </div>
                    <p className="text-sm text-muted sm:pt-2">
                        {employer.startDate} - {employer.endDate}
                    </p>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5">
                {employer.responsibilities.map(responsibility => (
                    <li key={responsibility}>
                        {responsibility}
                    </li>
                ))}
            </ul>
        </div>

    )
}

export default EmployerEntry