# %N/C%

- **Type:** Event
- **ID:** `mega.9002`
- **Listed in:** [Events > mega](https://www.stnewhorizons.org/ai/events/groups/mega.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=mega&selectedEvent=mega.9002](https://www.stnewhorizons.org/events.html?namespace=mega&selectedEvent=mega.9002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `mega` (faction: generic, category: misc, 18 events)
- **Title:** %N/C% (text key `mega.9002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_mega_art_installation` ([image](https://www.stnewhorizons.org/pictures/mega_art_installation.webp))
- **Source file:** `mega_megastructure_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The Exhibition Stations are complete. Each larger than many Starbases, these stations can accommodate millions of visitors per day. Now ready to open at long last, they will show samples of art from every race to celebrate the diversity of the galaxy. The first fleet of transport ships carrying visitors is already making its approach.

**Condition** (this text is used if):

- Is Xenophile

## Description variant 2 of 4

The Exhibition Stations are complete. Each larger than many Starbases, these stations can accommodate millions of visitors per day. Now ready to open at long last, they will display the true glory of \[From.Owner.GetAdj\] art! A small selection of Xeno-art shall also be displayed for comparison and mockery. The first fleet of transport ships carrying visitors is already making its approach.

**Condition** (this text is used if):

- Is Xenophobe OR Is homicidal

## Description variant 3 of 4

The Exhibition Stations are complete. Each larger than many Starbases, these stations can accommodate millions of visitors per day. Now ready to open at long last, they will display the artistry of \[From.Owner.GetSpeciesName\] and the galaxy to the delight of all. The first fleet of transport ships carrying visitors is already making its approach.

**Condition** (this text is used if):

- **None of these:**
  - Is Xenophobe
  - Is homicidal
  - Is Xenophile

## Description variant 4 of 4

The Exhibition Stations are complete. Each larger than many Starbases, these stations can accommodate millions of visitors per day. Now ready to open at long last, they will display the artistry of \[From.Owner.GetSpeciesName\] and the galaxy to the delight of all. The first fleet of transport ships carrying visitors is already making its approach.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
