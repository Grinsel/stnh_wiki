# Stone of Gol

- **Type:** Event
- **ID:** `STH_relics_flavour.2022`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2022](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2022)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Stone of Gol (text key `STH_relics_flavour.2022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_stone_of_gol_2` ([image](https://www.stnewhorizons.org/pictures/stone_of_gol_2.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

After clearing away many of the cave ins that have befallen this cavern network, it is clear that someone has already beaten us here. A corpse, less than a year expired, found within one of the chambers died off a disruptor blast.

Fortunately, it seems whomever was here did not find everything, as the archaeologist is able to quickly point out hidden rooms and chambers hidden away. Amongst other valuables, the second part of the Stone of Gol is found.

Heading back to the surface, one of the security teams notices a symbol on the privateers corpse, perhaps a lead to the next part of the artifact...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Random Controlled Planet:**
    - **Where:**
      - Is not the capital
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10000`
        - Planet class is **Class O (Pelagic)**
      - **Modifier:**
        - `factor = 100`
        - Is not a colony
    - Set Carrier Flag: Stoneofgol3Target
    - Remember this as target *"stoneofgol3Target"*

## Options (1)

1. Locate the Privateers.

## Option 1 of 1: Locate the Privateers.

Button text key: `STH_relics_flavour.2022.a`

### Effects

- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Society Research
- **Target "stoneofgol3Target":**
  - Create Archaeological Site: Stone of Gol

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
