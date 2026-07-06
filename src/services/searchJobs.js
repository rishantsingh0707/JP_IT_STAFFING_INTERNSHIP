import fs from "fs/promises";
import path from "path";

export async function searchLinkedInJobs({ keyword, contract = true }) {
    const filePath = path.resolve("src/output/jobs.json");

    const file = await fs.readFile(filePath, "utf8");
    const jobs = JSON.parse(file);

    let filtered = jobs;

    if (keyword) {
        const search = keyword.toLowerCase();

        filtered = filtered.filter(job =>
            job.title.toLowerCase().includes(search) ||
            job.description.toLowerCase().includes(search)
        );
    }

    if (contract) {
        filtered = filtered.filter(job =>
            job.title.toLowerCase().includes("contract") ||
            job.description.toLowerCase().includes("contract")
        );
    }

    return filtered;
}