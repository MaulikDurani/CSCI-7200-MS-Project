$(function(){
  var experimentId = '2113,1997';
  var treatmentId = '5042,4680';

  if(experimentId && treatmentId) {
    if (typeof ga !== 'undefined' && ga !== null) {
      ga('send', 'event', 'MPP-PXP', experimentId, treatmentId, {nonInteraction: true});
    }
  }
});