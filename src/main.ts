import { Serie } from './serie.js';
import { series } from './data.js';

const seriesTable: HTMLElement = document.getElementById("series")!;
const averageSeasonsElm: HTMLElement = document.getElementById("average-seasons")!;
const cardContainer: HTMLElement = document.getElementById("card-container")!;

renderSeriesInTable(series);
averageSeasonsElm.innerHTML = `Seasons average: ${getAverageSeasons(series)}`;

function renderSeriesInTable(series: Serie[]): void {
  series.forEach(s => {
    const trElement = document.createElement("tr");
    trElement.innerHTML = `
      <td>${s.id}</td>
      <td class="series-name text-primary" style="cursor:pointer">${s.name}</td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>`;
    trElement.querySelector(".series-name")!.addEventListener("click", () => showCard(s));
    seriesTable.appendChild(trElement);
  });
}

function getAverageSeasons(series: Serie[]): number {
  let totalSeasons: number = 0;
  series.forEach(s => totalSeasons += s.seasons);
  return totalSeasons / series.length;
}

function showCard(serie: Serie): void {
  cardContainer.innerHTML = `
    <div class="card" style="width: 22rem; margin-top: 1rem;">
      <img src="${serie.image}" class="card-img-top" alt="${serie.name}">
      <div class="card-body">
        <h5 class="card-title">${serie.name}</h5>
        <p class="card-text">${serie.description}</p>
        <a href="${serie.link}" target="_blank" class="btn btn-primary">More info</a>
      </div>
    </div>
  `;
}
