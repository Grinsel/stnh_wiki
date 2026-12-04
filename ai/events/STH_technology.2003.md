# Temporal Potential

- **Type:** Event
- **ID:** `STH_technology.2003`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2003](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Temporal Potential (text key `STH_technology.2003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_timechamber001` ([image](https://www.stnewhorizons.org/pictures/timechamber001.webp))
- **Source file:** `STH_technology_events.txt`

## Description

The old instructor gazes down the rows of the class, filled to the brim with aspiring temporal lieutenant-engineers from the Temporal Defense Agency. This is not a monolithic chamber of academia where decrepit theories were exhumed, but a cutting-edge military research station, where the latest of applicative temporal research is taught.

This is a joyous day for the Imperium, the instructor intoned in a serious tone that belied his words. A breakthrough in our understanding of time opens possibilities we cannot even dream of. In the background, a large holo-monitor shows potential timelines already adjusting themselves.

I have no doubt that all of you, when you were in first-year schooling were taught that time is a strict progression of cause to effect, but from a non-linear, non-subjective viewpoint, time is a tool that can be manipulated with as fine precision as our warp engines manipulate the three spatial dimensions the instructor continued. The audience listened rapturously. They all understood this was a truly momentus day for the Imperium.

## Trigger Conditions

The event can only fire if:

- Major Temporal Last Increased Tech: **yes**
- Has valid civic: **Masters of Time**

## Options (1)

1. We shall use this gift in honor of the Imperium.

## Option 1 of 1: We shall use this gift in honor of the Imperium.

Button text key: `STH_technology.2003.c`

### Effects

- Legendary Fixed Unity Reward: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **Randomly choose one of:**
  - **20:**
    - Small Timeline Change: **yes**
  - **10:**
    - Large Timeline Change: **yes**
  - **70:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
