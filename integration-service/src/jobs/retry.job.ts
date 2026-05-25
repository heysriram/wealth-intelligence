import axios from "axios";

import {
  getPendingJobs,
  markJobSuccess,
} from "../repositories/failedJobs.repository";

export const startRetryJob = () => {

  setInterval(async () => {

    console.log("Retry Worker Running");

    const jobs = await getPendingJobs();

    for (const job of jobs) {

      try {

        let url = "";

        if (
          job.service_name === "equity-service"
        ) {

          url =
            `${process.env.EQUITY_SERVICE_URL}${job.endpoint}`;
        }

        if (
          job.service_name === "mf-service"
        ) {

          url =
            `${process.env.MF_SERVICE_URL}${job.endpoint}`;
        }

        await axios.get(url);

        await markJobSuccess(job.job_id);

        console.log(
          `Job ${job.job_id} SUCCESS`
        );

      } catch (error) {

        console.log(
          `Job ${job.job_id} FAILED`
        );
      }
    }

  }, 30000);
};