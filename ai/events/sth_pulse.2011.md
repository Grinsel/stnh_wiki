# sth_pulse.2011

- **Type:** Event
- **ID:** `sth_pulse.2011`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2011](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2011)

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

- **For any country where:**
  - Country flag *"united_federation_of_planets"* is set
  - Is a subject/vassal
- Country type is **Ufp Member World**
- **Not:** Has Overlord: Event Target:United Federation Of Planets

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "\[THIS.GetName\] Not owned by the UFP"*
- Set Country Type: Fail text
- **Random Agreement:**
  - **Where:**
    - **The owner:**
      - **Not:** Is the same as Target "united federation of planets"
    - **Target:**
      - Is the same as The root scope
  - **Set Agreement Preset:**
    - Preset: Vassal
- **If the following is true:**
  - Country flag *"starfleet_science_country"* is set
- **Then do:**
  - Destroy country: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
