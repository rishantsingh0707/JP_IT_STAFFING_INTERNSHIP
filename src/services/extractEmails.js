// src/linkedin/extractEmails.js

const EMAIL_REGEX =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export async function extractRecruiterEmails(jobs = []) {

    console.log("=================================");
    console.log("Extracting Recruiter Emails");
    console.log("=================================");

    if (!Array.isArray(jobs)) {
        throw new Error("Jobs must be an array.");
    }

    const uniqueEmails = new Set();

    const recruiterJobs = [];

    for (const job of jobs) {

        if (!job.email) {
            console.log(`No email found for ${job.company}`);
            continue;
        }

        const email = job.email.trim().toLowerCase();

        if (!EMAIL_REGEX.test(email)) {
            console.log(`Invalid email: ${email}`);
            continue;
        }

        if (uniqueEmails.has(email)) {
            console.log(`Duplicate email skipped: ${email}`);
            continue;
        }

        uniqueEmails.add(email);

        recruiterJobs.push({
            ...job,
            email
        });
    }

    console.log(`Valid recruiter emails found: ${recruiterJobs.length}`);

    return recruiterJobs;
}