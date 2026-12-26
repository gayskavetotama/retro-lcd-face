const img = (n) => 'images/' + n + '.png'
const seq = (p, from, to) => {
  const list = []
  for (let i = from; i <= to; i++) list.push(img(p + '_' + i))
  return list
}
const digits = (p) => seq(p, 0, 9)

WatchFace({
  initView() {
    const NORMAL = hmUI.show_level.ONLY_NORMAL
    const AOD = hmUI.show_level.ONLY_AOD
    const LEFT = hmUI.align.LEFT
    const w = hmUI.widget

    // pre is '' for the normal screen and 'aod' for the always-on screen
    const face = (level, bg, pre) => {
      hmUI.createWidget(w.IMG, { x: 0, y: 0, w: 466, h: 466, src: img(bg), show_level: level })
      const time = {
        hour_zero: 1, hour_startX: 84, hour_startY: 214, hour_array: digits(pre + 'time'), hour_space: 0, hour_align: LEFT,
        minute_zero: 1, minute_startX: 204, minute_startY: 214, minute_array: digits(pre + 'time'), minute_space: 0, minute_follow: 0, minute_align: LEFT,
        show_level: level
      }
      if (level === NORMAL) {
        Object.assign(time, {
          second_zero: 1, second_startX: 308, second_startY: 233, second_array: digits('sec'), second_space: 0, second_follow: 0, second_align: LEFT,
          am_x: 347, am_y: 181, am_sc_path: img('am'), am_en_path: img('am'),
          pm_x: 347, pm_y: 181, pm_sc_path: img('pm'), pm_en_path: img('pm')
        })
      }
      hmUI.createWidget(w.IMG_TIME, time)
      const week = seq(pre + 'week', 1, 7)
      const month = seq(pre + 'month', 1, 12)
      const day = digits(pre + 'day')
      hmUI.createWidget(w.IMG_WEEK, { x: 87, y: 162, week_en: week, week_sc: week, week_tc: week, show_level: level })
      hmUI.createWidget(w.IMG_DATE, {
        month_startX: 229, month_startY: 162, month_sc_array: month, month_tc_array: month, month_en_array: month, month_is_character: true,
        day_startX: 156, day_startY: 162, day_sc_array: day, day_tc_array: day, day_en_array: day,
        day_zero: 1, day_space: 0, day_align: LEFT, day_follow: 0, day_is_character: false, show_level: level
      })
    }

    const value = (x, y, width, type, align, extra) =>
      hmUI.createWidget(w.TEXT_IMG, Object.assign({
        x, y, w: width, h: 27, font_array: digits('num'), h_space: 0, align_h: align, type, invalid_image: img('num_none'), show_level: NORMAL
      }, extra))

    face(NORMAL, 'bg', '')
    value(92, 317, 90, hmUI.data_type.STEP, LEFT)
    value(205, 317, 79, hmUI.data_type.BATTERY, LEFT, { unit_en: img('pct'), unit_sc: img('pct'), unit_tc: img('pct') })
    value(290, 317, 54, hmUI.data_type.HEART, hmUI.align.RIGHT)
    hmUI.createWidget(w.IMG_STATUS, { x: 324, y: 159, type: hmUI.system_status.CLOCK, src: img('bell'), show_level: NORMAL })
    // Covers the signal icon when the phone is disconnected
    hmUI.createWidget(w.IMG_STATUS, { x: 354, y: 158, type: hmUI.system_status.DISCONNECT, src: img('nolink'), show_level: NORMAL })

    face(AOD, 'bg_aod', 'aod')
  },
  onInit() {},
  build() {
    this.initView()
  },
  onDestroy() {}
})
