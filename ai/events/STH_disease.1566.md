# Send in a Medical Team

- **Type:** Event
- **ID:** `STH_disease.1566`
- **Listed in:** [Events > STH_disease](https://www.stnewhorizons.org/ai/events/groups/sth-disease.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1566](https://www.stnewhorizons.org/events.html?namespace=STH_disease&selectedEvent=STH_disease.1566)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_disease` (faction: generic, category: misc, 46 events)
- **Title:** Send in a Medical Team (text key `STH_disease.1566.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_medicalShip` ([image](https://www.stnewhorizons.org/pictures/olympic_class.webp))
- **Source file:** `STH_disease_events.txt`

## Description

\[Root.GetName\] Medical has begun preparations to send in a medical team to treat the recent outbreaks that have been plaguing our colonies.

This situation can only be tackled by a team lead by either a Nurse or a Doctor and would burn up valuable resources that could be used for tackling the disease conventionally, but a successful mission could bring us closer to finally curing this plague.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The source exists
- **Then do:**
  - **The source:**
    - Remember this as target *"plagueLocation"*
- **Otherwise:**
  - **Pick a random owned planet:**
    - **Where:**
      - Has Carrier Flag: PlagueLocation
    - Remember this as target *"plagueLocation"*

## Options (6)

1. Send in a Doctor.
2. Send in a Nurse.
3. No available medical leader.
4. Not enough resources.
5. Medical Team already Engaged.
6. Leave to local authorities

## Option 1 of 6: Send in a Doctor.

Button text key: `STH_disease.1566.a`

### Requires

The option can only be picked if:

- Has Cordrazine: Amount: more than 149
- Has Influence: Amount: more than 49
- **For any owned leader where:**
  - Leader Class: Scientist
  - Is Medical Leader: **yes**

### Shows if

The option is only shown if:

- **None of these:**
  - Has Special Project: \[diseasePop.GetPlagueName\] outbreak on \[diseasePop.Planet.GetName\]
  - Has Special Project: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]

### Effects

- Gain Cordrazine -150
- Small Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: \[diseasePop.GetPlagueName\] outbreak on \[diseasePop.Planet.GetName\]
  - Owner: This
  - Location: Event Target:PlagueLocation
- Set country flag *"disease_approach_send_aid_cooldown"* (60 days)

### Flags set

`disease_approach_send_aid_cooldown`

## Option 2 of 6: Send in a Nurse.

Button text key: `STH_disease.1566.b`

### Requires

The option can only be picked if:

- Has Cordrazine: Amount: more than 99
- Has Influence: Amount: more than 24
- **For any owned leader where:**
  - Leader Class: Scientist
  - Has trait **Nurse**

### Shows if

The option is only shown if:

- **None of these:**
  - Has Special Project: \[diseasePop.GetPlagueName\] outbreak on \[diseasePop.Planet.GetName\]
  - Has Special Project: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]

### Effects

- Gain Cordrazine -100
- Tiny Fixed Influence Cost: **yes**
- **Enable special project:**
  - Name: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]
  - Owner: This
  - Location: Event Target:PlagueLocation
- Set country flag *"disease_approach_send_aid_cooldown"* (50 days)

### Flags set

`disease_approach_send_aid_cooldown`

## Option 3 of 6: No available medical leader.

Button text key: `STH_disease.1566.c`

### Requires

The option can only be picked if:

- **None of these:**
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Is Medical Leader: **yes**
  - **For any owned leader where:**
    - Leader Class: Scientist
    - Has trait **Nurse**

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[This.GetPlagueName\] Outbreak on \[Target.GetName\]
    - **If the following is true:**
      - The source exists
    - **Then do:**
      - **Target:**
        - Is the same as The source
  - Set Situation Approach: Leave to local authorities

## Option 4 of 6: Not enough resources.

Button text key: `STH_disease.1566.d`

### Requires

The option can only be picked if:

- **None of these:**
  - Has Cordrazine: Amount: more than 149
  - Has Influence: Amount: more than 49

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[This.GetPlagueName\] Outbreak on \[Target.GetName\]
    - **If the following is true:**
      - The source exists
    - **Then do:**
      - **Target:**
        - Is the same as The source
  - Set Situation Approach: Leave to local authorities

## Option 5 of 6: Medical Team already Engaged.

Button text key: `STH_disease.1566.e`

### Requires

The option can only be picked if:

- Has Special Project: \[diseasePop.GetPlagueName\] outbreak on \[diseasePop.Planet.GetName\]
- Has Special Project: \[diseasePop.GetPlagueName\] epidemic on \[diseasePop.Planet.GetName\]

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[This.GetPlagueName\] Outbreak on \[Target.GetName\]
    - **If the following is true:**
      - The source exists
    - **Then do:**
      - **Target:**
        - Is the same as The source
  - Set Situation Approach: Leave to local authorities

## Option 6 of 6: Leave to local authorities

Button text key: `disease_approach_do_nothing`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[This.GetPlagueName\] Outbreak on \[Target.GetName\]
    - **If the following is true:**
      - The source exists
    - **Then do:**
      - **Target:**
        - Is the same as The source
  - Set Situation Approach: Leave to local authorities

## Flags set by this event

`disease_approach_send_aid_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
