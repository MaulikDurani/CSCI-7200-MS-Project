<div class="notification-wrapper world-map-background">
		<div class="container">
			<div class="notification-inner">
				<notification-content ng-bind-html="$ctrl.parseNotification($ctrl.data.notificationContent)"></notification-content>

				<div class="notification-ctas section-col-m-2 reset-l section-col-l-2">
					<div class="btn-col">
						<a class="button transparent" href="#" ng-click="$ctrl.closeNotification($event)"><content>{{$ctrl.data.stayCTA}}</content></a>
					</div>
					<div class="btn-col">
						<a dir="rtl" ng-repeat="region in $ctrl.regionsConfig.regions | filter:{'lang': 'ar'}:true" ng-if="$ctrl.arButton" class="button red" href="#" ng-click="$ctrl.applyOption($event, '//me.kaspersky.com')"><content>{{region.name || $ctrl.targetUrl.host}}</content></a>

						<a class="button red" href="#" ng-click="$ctrl.applyOption($event)"><content>{{$ctrl.regionObj.name || $ctrl.targetUrl.host}}</content></a>
					</div>
				</div>
			</div>
			
			<a href="#" data-notification-type="{{$ctrl.regionObj.lang}}" class="notification-button notification-close" ng-click="$ctrl.closeNotification($event)">&#x2716;</a>
		</div>
	</div>