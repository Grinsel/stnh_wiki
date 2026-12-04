# Border Breach

- **Type:** Event
- **ID:** `STH_situation.10`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.10](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.10)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Border Breach (text key `STH_situation.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

\[This.Owner.GetRulerName\] I have to report that a vessel from \[ship_target_country.GetName\] was caught on the wrong side of the border in a clear attempt to spy on our border defenses, we can report that one of our patrols was able to intercept and force the vessel back across the border, the ship took damage and it is unclear what state the ship was in, but this clear breach of our borders only escalates an already fragile situation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Security Officer** OR Has trait **Security Chief** OR Is Intel Leader:
    - Remember this as target *"security_leader"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is AI-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Remember this as target *"ship_target_country"*
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Remember this as target *"ship_target_country"*

## Options (1)

1. We must maintain our border security.

## Option 1 of 1: We must maintain our border security.

Button text key: `STH_situation.10.a`

### Effects

- **The owner:**
  - **Target "security leader":**
    - +100 Add Experience
- **Pick a random country:**
  - **Where:**
    - Is the same as Target "ship target country"
  - **Pick a random owned ship:**
    - **Where:**
      - Is Hero Ship: **no**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Unassign leader
    - Destroy Ship: This
- +5.5 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
