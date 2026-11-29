import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { ChartDataset, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { MemeberService } from '../../services/memeber-service';
import { EvtService } from '../../services/evt-service';
import { MemberEvent } from '../../services/member-event';

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule, MatChipsModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  Nb_Events:number = 0;
  Nb_Members: number = 0;
  types: String[] = [];
  chartLabels: String[] = [];
  chartData: ChartDataset[] = [{ label: 'Members', data: [] }];
  chartOptions: ChartOptions = {};
  chartLabelsbar: String[] = [];
  chartDatabar: ChartDataset[] = [{ label: 'Events', data: [] }];
  chartLabelsline: String[] = [];
  chartDataline: ChartDataset[] = [{ label: 'Events', data: [] }];

  constructor(private memberService: MemeberService, private EvtService: EvtService, private memberEventsService: MemberEvent) {
    this.memberService.getAllMembers().subscribe((members) => {
      this.Nb_Members = members.length;
      console.log('Types:');
      this.types = [...new Set(members.map((m) => m.type))];
     
      this.chartLabels = this.types;
      const counts = this.types.map(
        (type) => members.filter((m) => m.type === type).length
      );

      this.chartData = [{ label: 'Members', data: counts }];
    });
    this.EvtService.getAllEvents().subscribe((events) => {
      this.Nb_Events = events.length;
      const lieux = [...new Set(events.map((e) => e.lieu))];
      const counts = lieux.map(
        (lieu) => events.filter((e) => e.lieu === lieu).length
      );
      this.chartLabelsbar = lieux;
      this.chartDatabar = [{ label: 'Events', data: counts }];
    });
    this.memberEventsService.getAllmemberEvents().subscribe((memberEvents) => {
      const memberIds = [...new Set(memberEvents.map((me) => me.membreId))];
      console.log('Member IDs:', memberIds);
      const ids =memberIds.map((id) => memberEvents.filter((me) => me.membreId === id).length);
      this.chartLabelsline = memberIds;
      this.chartDataline = [{ label: 'Events', data: ids }]
  ;
});
  }
}