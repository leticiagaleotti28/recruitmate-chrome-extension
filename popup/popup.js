document.addEventListener("DOMContentLoaded", () => {
  const jobTitleEl = document.getElementById("job-title");
  const companyNameEl = document.getElementById("company-name");
  const saveButton = document.getElementById("save-job");
  const jobsListEl = document.getElementById("jobs");

  let currentJob = null;

  const STATUS_OPTIONS = [
    "Aplicado",
    "Em processo",
    "Rejeitado",
    "Oferta"
  ];

  function loadJobs() {
    chrome.storage.local.get(["jobs"], (result) => {
      const jobs = result.jobs || [];
      jobsListEl.innerHTML = "";

      if (jobs.length === 0) {
        jobsListEl.innerHTML = "<li>Nenhuma candidatura salva</li>";
        return;
      }

      jobs.forEach((job, index) => {
        const li = document.createElement("li");
        li.dataset.status = job.status;

        const statusOptionsHtml = STATUS_OPTIONS.map(
          (status) =>
            `<option value="${status}" ${
              status === job.status ? "selected" : ""
            }>${status}</option>`
        ).join("");

        li.innerHTML = `
          <strong>${job.title}</strong><br />
          <small>${job.company}</small><br />

          <select data-index="${index}">
            ${statusOptionsHtml}
          </select>
        `;

        li.querySelector("select").addEventListener("change", (e) => {
          const newStatus = e.target.value;

          chrome.storage.local.get(["jobs"], (res) => {
            const updatedJobs = res.jobs || [];
            updatedJobs[index].status = newStatus;

            chrome.storage.local.set({ jobs: updatedJobs }, loadJobs);
          });
        });

        jobsListEl.appendChild(li);
      });
    });
  }

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (!tab?.id) return;

    chrome.tabs.sendMessage(
      tab.id,
      { type: "GET_JOB_DATA" },
      (response) => {
        if (chrome.runtime.lastError || !response) return;

        currentJob = {
          id: tab.url,
          title: response.jobTitle,
          company: response.companyName,
          url: tab.url,
          status: "Aplicado",
          createdAt: new Date().toISOString()
        };

        jobTitleEl.textContent = response.jobTitle || "—";
        companyNameEl.textContent = response.companyName || "—";
      }
    );
  });

  saveButton.addEventListener("click", () => {
    if (!currentJob) {
      alert("Nenhuma vaga detectada");
      return;
    }

    chrome.storage.local.get(["jobs"], (result) => {
      const jobs = result.jobs || [];

      const alreadyExists = jobs.some(
        (job) => job.id === currentJob.id
      );

      if (alreadyExists) {
        alert("Essa vaga já foi salva");
        return;
      }

      jobs.push(currentJob);

      chrome.storage.local.set({ jobs }, loadJobs);
    });
  });

  loadJobs();
});
