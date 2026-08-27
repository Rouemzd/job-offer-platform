import { Component } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Chart, registerables } from 'chart.js';
import { forkJoin } from 'rxjs';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  totalAdmin: number = 0;
  totalcandidat: number = 0;
  totaloffre: number = 0;
 

  myGroup: FormGroup;

  private percentageChart?: Chart;
  private timer: any;

  constructor(private service: CrudService) {
    this.myGroup = new FormGroup({
      firstName: new FormControl()
    });

    Chart.register(...registerables);
  }

  ngOnInit(): void {
   
    this.loadStats();
  
    this.timer = setInterval(() => {
      this.loadStats();
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);

    
    if (this.percentageChart) {
      this.percentageChart.destroy();
      this.percentageChart = undefined;
    }
  }

  loadStats() {
    forkJoin({
      admins: this.service.getAdmin(),
      Clients: this.service.getOffre(),
      offre: this.service.getCandidat(),
      
    }).subscribe({
      next: ({ admins, Clients, offre,  }) => {
        this.totalAdmin = admins?.length || 0;
        this.totalcandidat = Clients?.length || 0;
        this.totaloffre = offre?.length || 0;
      

        this.renderOrUpdatePercentageChart();
      },
      error: (err) => {
        console.error('Erreur loadStats:', err);
      }
    });
  }
/* chart.js (ai)*/
  renderOrUpdatePercentageChart() {
    const total =
      this.totalAdmin +
      this.totalcandidat +
      this.totaloffre

    const percentageAdmin = total ? (this.totalAdmin / total) * 100 : 0;
    const percentagecandidat = total ? (this.totalcandidat / total) * 100 : 0;
    const percentageoffre = total ? (this.totaloffre / total) * 100 : 0;

    if (this.percentageChart) {
      this.percentageChart.data.labels = [
        'Admin',
        'candidat',
        'offre',
     
      ];

      this.percentageChart.data.datasets[0].data = [
        percentageAdmin,
        percentagecandidat,
        percentageoffre,
       
      ];

      this.percentageChart.update();
      return;
    }
   
    this.percentageChart = new Chart('percentageCanvas', { /*id dans html*/
      type: 'pie', 
      data: {
        labels: ['Admin', 'candidat', 'offre'],
        datasets: [{
          label: 'Pourcentage global',
          data: [
            percentageAdmin,
            percentagecandidat,
            percentageoffre
          ],
          backgroundColor: [
            '#0d6efd',
            '#198754', 
            '#ffc107'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          },
          title: {
            display: true,
            text: 'Pourcentage Admin / candidat / offre '
          },
          tooltip: {
            callbacks: {
label: (ctx) => `${ctx.label}: ${Number(ctx.raw)?.toFixed(1)} %`
            }
          }
        }
      }
    });
  }


}
