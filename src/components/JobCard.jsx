import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'

const JobCard = ({ job }) => {
    const navigate = useNavigate();

    if (!job) {
        return (
            <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-center h-64'>
                <p className='text-sm text-gray-500'>Job data unavailable</p>
            </div>
        )
    }

    const skills = Array.isArray(job.skills) ? job.skills : (typeof job.skills === 'string' ? job.skills.split(',').map(s => s.trim()) : [])

    return (
        <article
            onClick={() => navigate(`/jobs/${job._id}`)}
            className='bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer group'
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Badge variant="info" size="sm">{job.jobType}</Badge>
                    <span className="text-xs font-medium text-gray-900">{job.salary || "Salary not disclosed"}</span>
                </div>
            </div>

            <h2 className='text-lg font-bold text-gray-900 mb-1 group-hover:text-gray-700 transition-colors'>{job.title}</h2>
            <p className='text-gray-500 text-sm mb-3 flex items-center gap-1'>
                <span>📍</span> {job.location || 'Location not specified'}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
                {skills.slice(0, 4).map((skill, i) => (
                    <span key={i} className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded border border-blue-100 font-medium">
                        {skill}
                    </span>
                ))}
                {skills.length > 4 && (
                    <span className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded border border-gray-200 font-medium">
                        +{skills.length - 4} more
                    </span>
                )}
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/jobs/${job._id}`)
                    }}
                    className='w-full bg-gray-900 text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors text-sm flex items-center justify-center gap-2'
                >
                    View Details <span>→</span>
                </button>
            </div>
        </article>
    )
}

export default JobCard
