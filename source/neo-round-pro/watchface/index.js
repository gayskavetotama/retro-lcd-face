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

    const status = (pos, type, src, level) =>
      hmUI.createWidget(w.IMG_STATUS, { x: pos[0], y: pos[1], type, src: img(src), show_level: level })
    const level10 = (pos, type, images, level) =>
      hmUI.createWidget(w.IMG_LEVEL, { x: pos[0], y: pos[1], image_array: images, image_length: 10, type, show_level: level })

    // Drawn under the time, so AM/PM can cover the phone icon in 12-hour mode
    const underlay = (level) => {
      if (level === NORMAL) {
        status([153, 363], hmUI.system_status.DISCONNECT, 'offline', NORMAL)
      } else {
        level10([151, 362], hmUI.data_type.BATTERY, seq('aodbat', 1, 10), AOD)
        level10([218, 356], hmUI.data_type.STEP, seq('aodstep', 1, 10), AOD)
        status([284, 362], hmUI.system_status.DISCONNECT, 'aodoffline', AOD)
      }
    }

    const face = (level, bg, t, d, wk) => {
      hmUI.createWidget(w.IMG, { x: 0, y: 0, w: 466, h: 466, src: img(bg), show_level: level })
      underlay(level)
      const time = {
        hour_zero: 1, hour_startX: 75, hour_startY: 230, hour_array: digits(t), hour_space: 0, hour_align: LEFT,
        minute_zero: 1, minute_startX: 241, minute_startY: 230, minute_array: digits(t), minute_space: 0, minute_follow: 0, minute_align: LEFT,
        show_level: level
      }
      if (level === NORMAL) {
        Object.assign(time, {
          second_zero: 1, second_startX: 203, second_startY: 351, second_array: digits('sec'), second_space: 0, second_follow: 0, second_align: LEFT,
          am_x: 147, am_y: 357, am_sc_path: img('am'), am_en_path: img('am'),
          pm_x: 147, pm_y: 357, pm_sc_path: img('pm'), pm_en_path: img('pm')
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

    status([279, 363], hmUI.system_status.DISTURB, 'moon', NORMAL)
    status([308, 362], hmUI.system_status.CLOCK, 'alarm', NORMAL)

    const picture = (x, y, name) => hmUI.createWidget(w.IMG, { x, y, src: img(name), show_level: NORMAL })
    const page = (label, type, icon, extra) => {
      const text = {
        x: 209, y: 121, w: 180, h: 42, font_array: digits('num'), h_space: 0, align_h: LEFT,
        type, invalid_image: img('num_none'), show_level: NORMAL
      }
      if (type === hmUI.data_type.BATTERY) Object.assign(text, { unit_en: img('pct'), unit_sc: img('pct'), unit_tc: img('pct') })
      return [
        picture(209, 85, 'label_' + label),
        hmUI.createWidget(w.TEXT_IMG, text),
        level10([71, 71], type, seq('bar', 1, 10), NORMAL),
        icon
      ].concat(extra || [])
    }
    // The climber turns into a runner once the step goal is reached
    const climber = []
    for (let i = 1; i <= 10; i++) climber.push(img(i < 10 ? 'icon_walk' : 'icon_run'))

    // Data pages: tap the upper part of the LCD to move to the next one.
    const pages = [
      page('steps', hmUI.data_type.STEP, level10([107, 105], hmUI.data_type.STEP, climber, NORMAL)),
      page('heart', hmUI.data_type.HEART, picture(103, 107, 'icon_heart'), [picture(324, 122, 'ecg')]),
      page('calorie', hmUI.data_type.CAL, picture(103, 107, 'icon_calorie')),
      page('battery', hmUI.data_type.BATTERY, picture(103, 107, 'icon_battery'))
    ]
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
