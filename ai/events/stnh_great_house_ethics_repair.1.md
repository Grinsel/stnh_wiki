# stnh_great_house_ethics_repair.1

- **Type:** Event
- **ID:** `stnh_great_house_ethics_repair.1`
- **Listed in:** [Events > stnh_great_house_ethics_repair](https://www.stnewhorizons.org/ai/events/groups/stnh-great-house-ethics-repair.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=stnh_great_house_ethics_repair&selectedEvent=stnh_great_house_ethics_repair.1](https://www.stnewhorizons.org/events.html?namespace=stnh_great_house_ethics_repair&selectedEvent=stnh_great_house_ethics_repair.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `stnh_great_house_ethics_repair` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_great_house_ethics_repair_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"klingon_house_dgor"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Xenophile
- **Otherwise, if:**
  - Country flag *"klingon_house_noggra"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Authoritarian
- **Otherwise, if:**
  - Country flag *"klingon_house_mrek"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Authoritarian
- **Otherwise, if:**
  - Country flag *"klingon_house_gorkon"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Xenophile
- **Otherwise, if:**
  - Country flag *"klingon_house_tkuvma"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Fanatic Xenophobe
- **Otherwise, if:**
  - Country flag *"klingon_house_palkar"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Authoritarian
- **Otherwise, if:**
  - Country flag *"klingon_house_kruge"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Authoritarian
  - Country Add Ethic: Xenophobe
- **Otherwise, if:**
  - Country flag *"klingon_house_kmpec"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Authoritarian
- **Otherwise, if:**
  - Country flag *"klingon_house_mowga"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Authoritarian
- **Otherwise, if:**
  - Country flag *"klingon_house_targesh"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Authoritarian
- **Otherwise, if:**
  - Country flag *"klingon_house_vrag"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Authoritarian
- **Otherwise, if:**
  - Country flag *"klingon_house_ktohmaag"* is set
- **Then do:**
  - Clear Ethos: **yes**
  - Country Add Ethic: Militarist
  - Country Add Ethic: Spiritualist
  - Country Add Ethic: Authoritarian

## Triggered By (1)

Events that fire this event:

- [`stnh_great_house_ethics_repair.2`](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.2.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`stnh_great_house_ethics_repair.2`](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.2.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`stnh_great_house_ethics_repair.2`](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.2.md)
- depth 1: [`stnh_great_house_ethics_repair.1`](https://www.stnewhorizons.org/ai/events/stnh_great_house_ethics_repair.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
