const img = (n) => 'images/' + n + '.png'
const digits = (p) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => img(p + '_' + d))
const week = (p) => [1, 2, 3, 4, 5, 6, 7].map((d) => img(p + '_' + d))

WatchFace({
  initView() {
    const NORMAL = hmUI.show_level.ONLY_NORMAL
    const AOD = hmUI.show_level.ONLY_AOD
    const w = hmUI.widget

    const face = (level, bg, t, r, wk) => {
      hmUI.createWidget(w.IMG, { x: 0, y: 0, w: 466, h: 466, src: img(bg), show_level: level })
      const time = {
        hour_zero: 1, hour_startX: 59, hour_startY: 220, hour_array: digits(t), hour_space: 0, hour_align: hmUI.align.LEFT,
        minute_zero: 1, minute_startX: 203, minute_startY: 220, minute_array: digits(t), minute_space: 0, minute_follow: 0, minute_align: hmUI.align.LEFT,
        show_level: level
      }
      if (level === NORMAL) {
        Object.assign(time, {
          second_zero: 1, second_startX: 339, second_startY: 257, second_array: digits('sec'), second_space: 0, second_follow: 0, second_align: hmUI.align.LEFT,
          am_x: 367, am_y: 224, am_sc_path: img('am'), am_en_path: img('am'),
          pm_x: 367, pm_y: 224, pm_sc_path: img('pm'), pm_en_path: img('pm')
        })
      }
      hmUI.createWidget(w.IMG_TIME, time)
      hmUI.createWidget(w.IMG_WEEK, { x: 59, y: 168, week_en: week(wk), week_sc: week(wk), week_tc: week(wk), show_level: level })
      hmUI.createWidget(w.IMG_DATE, {
        day_startX: 349, day_startY: 168, day_sc_array: digits(r), day_tc_array: digits(r), day_en_array: digits(r),
        day_zero: 1, day_space: 0, day_align: hmUI.align.LEFT, day_is_character: false, show_level: level
      })
    }

    face(NORMAL, 'bg', 'time', 'day', 'week')
    hmUI.createWidget(w.TEXT_IMG, {
      x: 185, y: 172, w: 66, h: 26, font_array: digits('feat'), h_space: 0,
      align_h: hmUI.align.LEFT, type: hmUI.data_type.BATTERY, invalid_image: img('feat_none'), show_level: NORMAL
    })
    face(AOD, 'bg_aod', 'aodtime', 'aodday', 'aodweek')
  },
  onInit() {},
  build() {
    this.initView()
  },
  onDestroy() {}
})
