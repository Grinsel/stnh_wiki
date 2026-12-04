# The \[From.From.GetName\] Incident

- **Type:** Event
- **ID:** `STH_theTerratinIncident_event.6`
- **Listed in:** [Events > STH_theTerratinIncident_event](https://www.stnewhorizons.org/ai/events/groups/sth-theterratinincident-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_theTerratinIncident_event&selectedEvent=STH_theTerratinIncident_event.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theTerratinIncident_event` (faction: generic, category: anomaly, 16 events)
- **Title:** The \[From.From.GetName\] Incident (text key `STH_theTerratinIncident_event.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theTerratinIncident3` ([image](https://www.stnewhorizons.org/pictures/theTerratinIncident3.webp))
- **Source file:** `STH_anomaly_theTerratinIncident.txt`

## Description

After a brief confirmation of terms, Captain \[Root.GetLeaderName\] successfully negotiates the return of the crew - fully restored to their original size by the transporter beam, and the transport of the city population to the ship for resettlement. As the ship's transporter lacks the original patterns of the city inhabitants, their size remains microscopic.

Communication ensues with the inhabitants, and Captain \[Root.GetLeaderName\] is told by their leader how the city came to be. The inhabitants are the descendants of a freighter passing through this system decades ago, who suffered the shrinking effect with no way to halt it until it reached its maximum effect. Over time they built a civilisation on this world, distinct from their origins. Their leader begs Captain \[Root.GetLeaderName\] to find them a new, safer home.

## Options (1)

1. We will relocate them.

## Option 1 of 1: We will relocate them.

Button text key: `STH_theTerratinIncident_event.6.a`

### Effects

- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - **None of the following:**
        - **The planet:**
          - Has Carrier Flag: TerratinColonyTarget
    - ***Behind the scenes:***
      - **The planet:**
        - Set Carrier Flag: TerratinColonyTarget
      - Remember this as target *"terratinColonyTarget"*
    - **Enable special project:**
      - Name: Miniaturised Population Relocation
      - Location: Event Target:TerratinColonyTarget

## Triggered By (1)

Events that fire this event:

- [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`) - via option 1 "Open a channel to the city, let's negotiate."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.1.md) (`STH_theTerratinIncident_event.1`)
- depth 1: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.5.md) (`STH_theTerratinIncident_event.5`)
- depth 2: [The \[From.From.GetName\] Incident](https://www.stnewhorizons.org/ai/events/STH_theTerratinIncident_event.6.md) (`STH_theTerratinIncident_event.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
