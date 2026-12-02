window.order = window.order || {
  makeService: function () {},
  init: function () {
    return {
      then: function (cb) {
        cb(false)
      }
    }
  },
  setNicD: function () {}
}
