# Strength through Purity

- **Type:** Event
- **ID:** `STH_technology.2005`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2005](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Strength through Purity (text key `STH_technology.2005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genetics` ([image](https://www.stnewhorizons.org/pictures/genetics.webp))
- **Source file:** `STH_technology_events.txt`

## Description

For generations, we slumbered away on a forsaken asteroid. Our lesser parents feared us but not enough to destroy us irrevocably - they merely cast us away, out of sight, frozen. Fools.

Now, with every new breakthrough, our strength grows. We have more than they could possibly dream. They rely on technology, devices of metal, but a device can only be improved so far. Improve the man using the device, and you gain a thousand fold.

We failed the last time, this is true. But the humans only survived by being billions to our thousands, and even then, they won by the skin of their neck. We would not make the same mistake next time.

We are stronger, better, wiser. When we come back to Earth and bring it true order; all would change.

## Trigger Conditions

The event can only fire if:

- Genetic Last Increased Tech: **yes**
- Has valid civic: **Strength through Purity**

## Options (1)

1. For the glory of man!

## Option 1 of 1: For the glory of man!

Button text key: `STH_technology.2005.c`

### Effects

- Legendary Fixed Unity Reward: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
