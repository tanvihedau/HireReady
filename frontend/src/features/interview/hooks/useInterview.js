import { getAllInterviewReports, generateInterviewReport, getInterviewReportById} from "../services/interview.api"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"



export const useInterview = () => {
const context = useContext(InterviewContext)
if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider")
}

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.jobReport)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response.jobReports
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.jobReport)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
        return response.jobReport
    }

    const getReports = async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.jobReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response.jobReports
    }

  
  
    return { loading, report, reports, generateReport, getReportById, getReports }

}