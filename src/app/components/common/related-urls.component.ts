/* eslint-disable @angular-eslint/template/eqeqeq */
import {Component, ChangeDetectionStrategy, Input} from '@angular/core';
@Component({
  standalone: false,
  selector: 'webmapp-related-urls',
  template: `
  @if (relatedUrls !== null) {
    <div>
      @for (item of relatedUrls|keyvalue; track item) {
        <a [href]="item.value" target="_blank" style="display:block">{{item.key}}</a>
      }
    </div>
  }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RelatedUrlsComponent {
  @Input('relatedUrls') relatedUrls: {[label: string]: string};
}
