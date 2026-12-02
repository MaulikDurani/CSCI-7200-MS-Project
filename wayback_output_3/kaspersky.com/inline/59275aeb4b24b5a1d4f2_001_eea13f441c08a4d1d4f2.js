<div class="notification-wrapper world-map-background">
		<div class="container">
			<div class="notification-inner">
				<notification-content ng-bind-html="$ctrl.parseNotification($ctrl.data.notificationContent)"></notification-content>

				<div class="notification-ctas">
					<a class="button transparent" href="#" ng-click="$ctrl.closeNotification($event)"><content>{{$ctrl.data.stayCTA}}</content></a>
					<a class="button red" href="#" ng-click="$ctrl.applyOption($event)"><content>{{$ctrl.regionObj.name || $ctrl.targetUrl.host}}</content></a>
				</div>
			</div>
			
			<a href="#" data-notification-type="{{$ctrl.regionObj.lang}}" class="notification-button notification-close" ng-click="$ctrl.closeNotification($event)">&#x2716;</a>
		</div>
	</div>