import React from 'react'
import JobPreview from '../Component/JobPriview'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import axios from 'axios'
import { backendurl } from '../config'
import toast from 'react-hot-toast'
import { useState } from 'react'
import Loading from '../Component/Loading'
import Jobpage from '../Component/Jobpage'

export default function Jobdetail () {
  const { jobid } = useParams()
  const navigate = useNavigate()
  const [Jobdata, setJobdata] = useState({})
  const [datloading, setdatloading] = useState(false)

  const GetJobDetail = async () => {
    setdatloading(true)

    try {
      const request = await axios.get(`${backendurl}/data/job-detail/${jobid}`)

      if (request.data.success) {
        setJobdata(request.data.job)
        setdatloading(false)
      }
    } catch (error) {
      console.log(error)
      setdatloading(false)

      toast.error(error?.response?.data?.message || 'Something went wrong')
    }
  }
  useEffect(() => {
    GetJobDetail()
  }, [])

  return datloading ? (
    <Loading />
  ) : (
    <div className='flex justify-center items-center   bg-gray-50 min-h-[93vh]'>
      {Object.keys(Jobdata).length > 0 ? (
        <div className=''>
          {/* <JobPreview finaljobdata={Jobdata} accessby={'candidate'} /> */}
          <Jobpage finaljobdata={Jobdata} accessby={'candidate'} />
          <div className='mt-8 mb-6 bg-white border border-red-100 rounded-2xl p-5 sm:p-6 shadow-sm'>
            <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
              <div>
                <h2 className='text-xl sm:text-2xl font-bold text-gray-900'>
                  Explore More <span className='text-red-600'>Jobs</span>
                </h2>
                <p className='text-sm text-gray-500 mt-1'>
                  Discover more opportunities and find your dream job.
                </p>
              </div>

              <button
                onClick={() => navigate('/')}
                className='bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-md shadow-red-100 whitespace-nowrap'
              >
                Explore More Jobs →
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className='fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4'>
          <div className='relative w-full max-w-5xl items-center  rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]     '>
            <div className='bg-white p-6 rounded-xl shadow-sm text-center border border-gray-200 max-w-sm w-full'>
              <h2 className='text-lg font-bold text-gray-800'>
                No Job Data Found
              </h2>
              <p className='text-gray-500 text-xs mt-1'>
                The job details you are looking for are missing.
              </p>

              <button
                onClick={() => navigate(-1)}
                className='mt-4 bg-red-600 hover:bg-red-700 text-white font-medium px-5 py-2 rounded-lg text-sm transition'
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
