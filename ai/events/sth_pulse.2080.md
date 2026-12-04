# sth_pulse.2080

- **Type:** Event
- **ID:** `sth_pulse.2080`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2080](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2080)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **Any one of:**
  - **All of:**
    - Global flag *"sth_naval_cap_penalty_on"* is set
    - Used Naval Capacity Percent: more than 1
  - Country flag *"sth_overcap_band_1"* is set
  - Country flag *"sth_overcap_band_2"* is set
  - Country flag *"sth_overcap_band_3"* is set
  - Country flag *"sth_overcap_band_4"* is set
  - Has active modifier **Fleet Cap Breached I**
  - Has active modifier **Fleet Cap Breached II**
  - Has active modifier **Fleet Cap Breached III**
  - Has active modifier **Fleet Cap Breached IV**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Global flag *"sth_naval_cap_penalty_on"* is set
- **Then do:**
  - **If the following is true:**
    - Has active modifier **Fleet Cap Breached I**
  - **Then do:**
    - Remove modifier **"Fleet Cap Breached I"**
  - **If the following is true:**
    - Has active modifier **Fleet Cap Breached II**
  - **Then do:**
    - Remove modifier **"Fleet Cap Breached II"**
  - **If the following is true:**
    - Has active modifier **Fleet Cap Breached III**
  - **Then do:**
    - Remove modifier **"Fleet Cap Breached III"**
  - **If the following is true:**
    - Has active modifier **Fleet Cap Breached IV**
  - **Then do:**
    - Remove modifier **"Fleet Cap Breached IV"**
  - Remove country flag *"sth_overcap_band_1"*
  - Remove country flag *"sth_overcap_band_2"*
  - Remove country flag *"sth_overcap_band_3"*
  - Remove country flag *"sth_overcap_band_4"*
- **Otherwise, if:**
  - Used Naval Capacity Percent: more than 1.5
- **Then do:**
  - **If the following is true:**
    - **Not:** Country flag *"sth_overcap_band_4"* is set
  - **Then do:**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached I**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached I"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached II**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached II"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached III**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached III"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached IV**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached IV"**
    - Remove country flag *"sth_overcap_band_1"*
    - Remove country flag *"sth_overcap_band_2"*
    - Remove country flag *"sth_overcap_band_3"*
    - Set country flag *"sth_overcap_band_4"*
    - Apply modifier **"Fleet Cap Breached IV"** for -1 days
  - **Otherwise, if:**
    - **Not:** Has active modifier **Fleet Cap Breached IV**
  - **Then do:**
    - Apply modifier **"Fleet Cap Breached IV"** for -1 days
- **Otherwise, if:**
  - Used Naval Capacity Percent: more than 1.25
- **Then do:**
  - **If the following is true:**
    - **Not:** Country flag *"sth_overcap_band_3"* is set
  - **Then do:**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached I**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached I"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached II**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached II"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached III**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached III"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached IV**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached IV"**
    - Remove country flag *"sth_overcap_band_1"*
    - Remove country flag *"sth_overcap_band_2"*
    - Remove country flag *"sth_overcap_band_4"*
    - Set country flag *"sth_overcap_band_3"*
    - Apply modifier **"Fleet Cap Breached III"** for -1 days
  - **Otherwise, if:**
    - **Not:** Has active modifier **Fleet Cap Breached III**
  - **Then do:**
    - Apply modifier **"Fleet Cap Breached III"** for -1 days
- **Otherwise, if:**
  - Used Naval Capacity Percent: more than 1.1
- **Then do:**
  - **If the following is true:**
    - **Not:** Country flag *"sth_overcap_band_2"* is set
  - **Then do:**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached I**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached I"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached II**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached II"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached III**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached III"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached IV**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached IV"**
    - Remove country flag *"sth_overcap_band_1"*
    - Remove country flag *"sth_overcap_band_3"*
    - Remove country flag *"sth_overcap_band_4"*
    - Set country flag *"sth_overcap_band_2"*
    - Apply modifier **"Fleet Cap Breached II"** for -1 days
  - **Otherwise, if:**
    - **Not:** Has active modifier **Fleet Cap Breached II**
  - **Then do:**
    - Apply modifier **"Fleet Cap Breached II"** for -1 days
- **Otherwise, if:**
  - Used Naval Capacity Percent: more than 1
- **Then do:**
  - **If the following is true:**
    - **Not:** Country flag *"sth_overcap_band_1"* is set
  - **Then do:**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached I**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached I"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached II**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached II"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached III**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached III"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached IV**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached IV"**
    - Remove country flag *"sth_overcap_band_2"*
    - Remove country flag *"sth_overcap_band_3"*
    - Remove country flag *"sth_overcap_band_4"*
    - Set country flag *"sth_overcap_band_1"*
    - Apply modifier **"Fleet Cap Breached I"** for -1 days
  - **Otherwise, if:**
    - **Not:** Has active modifier **Fleet Cap Breached I**
  - **Then do:**
    - Apply modifier **"Fleet Cap Breached I"** for -1 days
- **Otherwise:**
  - **If the following is true:**
    - **Any one of:**
      - Country flag *"sth_overcap_band_1"* is set
      - Country flag *"sth_overcap_band_2"* is set
      - Country flag *"sth_overcap_band_3"* is set
      - Country flag *"sth_overcap_band_4"* is set
      - Has active modifier **Fleet Cap Breached I**
      - Has active modifier **Fleet Cap Breached II**
      - Has active modifier **Fleet Cap Breached III**
      - Has active modifier **Fleet Cap Breached IV**
  - **Then do:**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached I**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached I"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached II**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached II"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached III**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached III"**
    - **If the following is true:**
      - Has active modifier **Fleet Cap Breached IV**
    - **Then do:**
      - Remove modifier **"Fleet Cap Breached IV"**
    - Remove country flag *"sth_overcap_band_1"*
    - Remove country flag *"sth_overcap_band_2"*
    - Remove country flag *"sth_overcap_band_3"*
    - Remove country flag *"sth_overcap_band_4"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_monthly_pulse_country`

## Flags set by this event

`sth_overcap_band_1`, `sth_overcap_band_2`, `sth_overcap_band_3`, `sth_overcap_band_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
