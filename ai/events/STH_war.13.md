# Unable to Save the Missing Crew

- **Type:** Event
- **ID:** `STH_war.13`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.13](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Unable to Save the Missing Crew (text key `STH_war.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_crewDeath` ([image](https://www.stnewhorizons.org/pictures/crewDeath.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] our rescue fleet was unable to save the crew from the planets surface, this has had a negative impact to moral on \[Root.Capital.GetName\].

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- Apply modifier **"Abandoned Crew"** for 360 days
- Set country flag *"sth_war_crashed_starship_failed"* (500 days)

### Flags set

`sth_war_crashed_starship_failed`

## Flags set by this event

`sth_war_crashed_starship_failed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
