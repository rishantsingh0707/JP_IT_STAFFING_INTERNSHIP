import { searchLinkedInJobs } from "../services/searchJobs.js";
import { extractRecruiterEmails } from "../services/extractEmails.js";
import { sendApplicationEmail } from "../services/sendEmail.js";
import path from "path";

export const runAutomation = async (req, res) => {
    try {
        const {
            keyword = "Java Developer",
            contract = true,
        } = req.body;
        const resumePath = path.resolve("src/resume", "Resume.pdf");

        console.log("=================================");
        console.log("Starting Job Automation...");
        console.log("=================================");

        // Search jobs
        const jobs = await searchLinkedInJobs({
            keyword,
            contract
        });

        if (!jobs.length) {
            return res.status(404).json({
                success: false,
                message: "No jobs found."
            });
        }

        console.log(`${jobs.length} jobs found.`);

        //Extract recruiter emails
        const recruiterJobs = await extractRecruiterEmails(jobs);

        if (!recruiterJobs.length) {
            return res.status(404).json({
                success: false,
                message: "No recruiter email addresses found."
            });
        }

        let sent = 0;
        const failed = [];

        // Send emails
        for (const job of recruiterJobs) {
            if (!job.email) continue;

            try {
                await sendApplicationEmail({
                    recruiterEmail: job.email,
                    recruiterName: job.recruiterName ?? "Recruiter",
                    company: job.company,
                    jobTitle: job.title,
                    resumePath
                });

                sent++;

                console.log(`✔ Email sent to ${job.email}`);
            } catch (err) {
                console.error(`✖ Failed for ${job.email}`);

                failed.push({
                    email: job.email,
                    reason: err.message
                });
            }
        }

        return res.status(200).json({
            success: true,
            totalJobs: jobs.length,
            recruiterEmails: recruiterJobs.length,
            emailsSent: sent,
            failed
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Automation failed.",
            error: error.message
        });
    }
};