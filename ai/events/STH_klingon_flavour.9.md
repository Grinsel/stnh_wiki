# Deeds Worthy of Song

- **Type:** Event
- **ID:** `STH_klingon_flavour.9`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.9](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** Deeds Worthy of Song (text key `STH_klingon_flavour.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_theSwordOfKahless9` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless9.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

The renowned songwrights L'narD and CoH'n put aside their bitter house rivalries to collaborate on their epic celebration of \[officer.GetName\]'s victories.

The \[Root.GetRulerTitle\] \[ruler.GetHerHim\]self demanded the first performance be in the Grand Opera Chambers on \[Root.Capital.GetName\], with the entire Council in attendance.

The performance was widely judged to have been both L'narD and CoH'n's best work yet, and the recording of the three hour epic has found a place in almost every House on \[Root.Capital.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Ruler:**
  - Remember this as target *"ruler"*
- **For every owned leader:**
  - **Where:**
    - Leader flag *"opera_worthy"* is set
  - Remember this as target *"officer"*
  - Remove leader flag *"opera_worthy"*
  - Gain trait: **Hero of the Empire**

## Options (1)

1. pujbe' ghe'naQ!

## Option 1 of 1: pujbe' ghe'naQ!

Button text key: `STH_klingon_flavour.9.a`

### Effects

- Apply modifier **"A Great Opera"** for 4800 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
