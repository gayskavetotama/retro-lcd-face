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

    const face = (level, bg, t, d, wk) => {
      hmUI.createWidget(w.IMG, { x: 0, y: 0, w: 466, h: 466, src: img(bg), show_level: level })
      const time = {
        hour_zero: 1, hour_startX: 75, hour_startY: 230, hour_array: digits(t), hour_space: 0, hour_align: LEFT,
        minute_zero: 1, minute_startX: 241, minute_startY: 230, minute_array: digits(t), minute_space: 0, minute_follow: 0, minute_align: LEFT,
        show_level: level
      }
      if (level === NORMAL) {
        Object.assign(time, {
          second_zero: 1, second_startX: 203, second_startY: 351, second_array: digits('sec'), second_space: 0, second_follow: 0, second_align: LEFT,
          am_x: 143, am_y: 359, am_sc_path: img('am'), am_en_path: img('am'),
          pm_x: 143, pm_y: 359, pm_sc_path: img('pm'), pm_en_path: img('pm')
        })
      }
      hmUI.createWidget(w.IMG_TIME, time)
      const week = seq(wk, 1, 7)
      hmUI.createWidget(w.IMG_WEEK, { x: 209, y: 179, week_en: week, week_sc: week, week_tc: week, show_level: level })
      hmUI.createWidget(w.IMG_DATE, {
        month_startX: 357, month_startY: 179, month_sc_array: digits(d), month_tc_array: digits(d), month_en_array: digits(d),
        month_zero: 1, month_space: 0, month_align: LEFT, month_is_character: false,
        day_startX: 289, day_startY: 179, day_sc_array: digits(d), day_tc_array: digits(d), day_en_array: digits(d),
        day_zero: 1, day_space: 0, day_align: LEFT, day_follow: 0, day_is_character: false, show_level: level
      })
    }

    face(NORMAL, 'bg', 'time', 'date', 'week')

    hmUI.createWidget(w.IMG_STATUS, { x: 277, y: 362, type: hmUI.system_status.CLOCK, src: img('bell'), show_level: NORMAL })
    hmUI.createWidget(w.IMG_STATUS, { x: 305, y: 362, type: hmUI.system_status.DISTURB, src: img('dnd'), show_level: NORMAL })

    // Data pages: tap the upper part of the LCD to move to the next one.
    const pages = [
      { icon: 'icon_steps', type: hmUI.data_type.STEP },
      { icon: 'icon_heart', type: hmUI.data_type.HEART },
      { icon: 'icon_calorie', type: hmUI.data_type.CAL },
      { icon: 'icon_battery', type: hmUI.data_type.BATTERY }
    ].map((p) => [
      hmUI.createWidget(w.IMG, { x: 103, y: 107, src: img(p.icon), show_level: NORMAL }),
      hmUI.createWidget(w.TEXT_IMG, {
        x: 209, y: 121, w: 180, h: 42, font_array: digits('num'), h_space: 0, align_h: LEFT,
        type: p.type, invalid_image: img('num_none'), show_level: NORMAL
      }),
      hmUI.createWidget(w.IMG_LEVEL, {
        x: 71, y: 71, image_array: seq('bar', 1, 10), image_length: 10, type: p.type, show_level: NORMAL
      })
    ])
    let current = 0
    const showPage = () => {
      pages.forEach((widgets, i) => widgets.forEach((it) => it.setProperty(hmUI.prop.VISIBLE, i === current)))
    }
    showPage()
    hmUI.createWidget(w.IMG, { x: 62, y: 62, w: 342, h: 150, src: img('tap'), show_level: NORMAL })
      .addEventListener(hmUI.event.CLICK_DOWN, () => {
        current = (current + 1) % pages.length
        showPage()
      })

    face(AOD, 'bg_aod', 'aodtime', 'aoddate', 'aodweek')
  },
  onInit() {},
  build() {
    this.initView()
  },
  onDestroy() {}
})
