# Smear Campaign Exposed

- **Type:** Event
- **ID:** `operation.3020`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.3020](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.3020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Smear Campaign Exposed (text key `operation.3020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:From:**
  - **Depending on:**
    - Trigger: Has Country Flag
    - `smear_campaign_espionage = true`
    - *@event_target = true*
    - **Smear Campaign Instigator:**
      - The \[smear_campaign_recipient.GetName\] have delivered a dossier to us, detailing complex allegations of espionage which were intended to drive a wedge between our two empires. It seems the \[smear_campaign_instigator.GetName\] wish to sow distrust between us. Although the \[smear_campaign_instigator.GetAdj\] operation was carried out in secrecy, it was apparently no match for \[smear_campaign_recipient.GetAdj\] Encryption. Instead of keeping that knowledge to themselves, they have chosen to open their files to us.
    - `smear_campaign_insulted = true`
    - *@event_target = true*
    - **Smear Campaign Instigator:**
      - The \[smear_campaign_recipient.GetName\] have approached us with a delicately-worded dossier on the \[smear_campaign_instigator.GetName\], who seem to wish us ill. If the \[smear_campaign_recipient.GetAdj\] files are to be believed, the \[smear_campaign_instigator.GetName\] intended to damage any relationship between us and the \[smear_campaign_recipient.GetName\] by seeding slanderous lies in our name. Although the \[smear_campaign_instigator.GetAdj\] operation was carried out in secrecy, it was apparently no match for \[smear_campaign_recipient.GetAdj\] Encryption. Instead of keeping that knowledge to themselves, they have chosen to open their files to us.
    - `smear_campaign_deceived = true`
    - *@event_target = true*
    - **Smear Campaign Instigator:**
      - The \[smear_campaign_recipient.GetName\] has delivered a dossier to us, exposing an elaborate plot which was intended to drive a wedge between our two empires. The \[smear_campaign_instigator.GetName\] are named as its would-be perpetrators. Although the \[smear_campaign_instigator.GetAdj\] operation was carried out in secrecy, it was apparently no match for \[smear_campaign_recipient.GetAdj\] Encryption. Instead of keeping that knowledge to themselves, they have chosen to open their files to us.
    - **Fail text:**
      - The \[smear_campaign_recipient.GetName\] have delivered a dossier to us, detailing complex allegations of espionage which were intended to drive a wedge between our two empires. It seems the \[smear_campaign_instigator.GetName\] wish to sow distrust between us. Although the \[smear_campaign_instigator.GetAdj\] operation was carried out in secrecy, it was apparently no match for \[smear_campaign_recipient.GetAdj\] Encryption. Instead of keeping that knowledge to themselves, they have chosen to open their files to us.

## Trigger Conditions

The event can only fire if:

- Target "smear campaign instigator" exists
- Target "smear campaign recipient" exists
- Target "smear campaign target" exists

## Options (2)

1. Or so they claim...
2. We owe the \[from.GetName\] a debt.

## Option 1 of 2: Or so they claim...

Button text key: `operation.3020.a`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x10)** if Has Ai Personality: Xenophobic Isolationists

## Option 2 of 2: We owe the \[from.GetName\] a debt.

Button text key: `operation.3020.b`

### Effects

- **Add Favors:**
  - **Target:** event_target:smear_campaign_recipient
  - `value = 2`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x3)** if
  - **Any one of:**
    - Has Ai Personality: Fanatic Befrienders
    - **All of:**
      - Has Federation: **yes**
      - **Target "smear campaign recipient":**
        - Has Federation: **yes**
        - **The federation:**
          - Is the same as The root scope -> The federation
      - **Target "smear campaign instigator":**
        - **None of these:**
          - Has Federation: **no**
          - **All of:**
            - Has Federation: **yes**
            - **The federation:**
              - Is the same as The root scope -> The federation
    - **All of:**
      - **Trust:**
        - Who: Event Target:Smear Campaign Recipient
        - Value: more than 50
      - **Trust:**
        - Who: Event Target:Smear Campaign Instigator
        - Value: fewer than 50
    - **The source's source:**
      - Is Rival: Root
- **More likely (x4)** if
  - **Trust:**
    - Who: Event Target:Smear Campaign Recipient
    - Value: more than 80
  - Is Rival: Event Target:Smear Campaign Instigator

## After Effects

Executed after the player has picked an option (whichever it is):

- **Target "smear campaign recipient":**
  - Remove country flag *"smear_campaign_espionage"*
  - *@event_target = true*
  - `smear_campaign_instigator = true`
  - Remove country flag *"smear_campaign_insulted"*
  - *@event_target = true*
  - `smear_campaign_instigator = true`
  - Remove country flag *"smear_campaign_deceived"*
  - *@event_target = true*
  - `smear_campaign_instigator = true`

## Triggered By (3)

Events that fire this event:

- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3010.md) (`operation.3010`) - via option 2 "Inform the \[smear_campaign_target.GetName\]."
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3011.md) (`operation.3011`) - via option 2 "Inform the \[smear_campaign_target.GetName\]."
- [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3012.md) (`operation.3012`) - via option 2 "Inform the \[smear_campaign_target.GetName\]."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Smear Campaign Detected](https://www.stnewhorizons.org/ai/events/operation.3010.md) (`operation.3010`)
- depth 2: [Smear Campaign Exposed](https://www.stnewhorizons.org/ai/events/operation.3020.md) (`operation.3020`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
