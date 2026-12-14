const QUESTIONS = [
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "A paramedic arrives at a home where an unresponsive 45-year-old man has a pulse but is not breathing normally, and no family is present. Which type of consent allows the crew to begin treatment immediately?",
    "options": {
      "A": "Expressed consent obtained from a bystander who volunteers to speak for the patient",
      "B": "Informed consent documented on the agency refusal form before any care begins",
      "C": "Implied consent, because a reasonable person would want help for a life threat",
      "D": "Parental consent obtained by telephone from the patient's nearest adult relative"
    },
    "answer": "C",
    "explanation": "Implied consent applies to an unresponsive patient with a life threat because the law presumes a reasonable person would accept help. A bystander cannot legally give expressed consent for another adult, an agency refusal form documents declining care rather than permitting it, and parental consent concerns minors, which this adult patient is not.",
    "id": 1
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "A 30-year-old woman with a minor ankle sprain is alert, answers all questions correctly and declines transport. Her vital signs are normal. What is the best next step before leaving the scene?",
    "options": {
      "A": "Explain the risks of declining care, confirm her understanding, document the discussion and obtain her signature",
      "B": "Request police assistance to compel transport because refusing medical care against advice is considered unsafe behavior by adults",
      "C": "Leave immediately because a patient with a minor injury never requires any refusal documentation",
      "D": "Contact her employer to verify that she has permission to decline an ambulance transport"
    },
    "answer": "A",
    "explanation": "A capable adult may refuse, and the crew protects both patient and agency by explaining risks, confirming understanding and documenting. Police have no authority to compel transport of a capable adult with a minor injury, skipping documentation leaves the crew exposed to liability, and an employer has no role in a patient's decision.",
    "id": 2
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "An advanced EMT is working in a state whose scope of practice allows intravenous dextrose but not endotracheal intubation. The patient needs an advanced airway and the medic unit is 20 minutes away. What does the scope of practice require?",
    "options": {
      "A": "Perform intubation anyway because a life threat always overrides state licensing rules",
      "B": "Ask the patient's family to sign a waiver permitting skills beyond the licensed level",
      "C": "Intubate only after the medical director's verbal order is recorded by dispatch",
      "D": "Provide basic airway care within scope and request the higher-level unit to continue"
    },
    "answer": "D",
    "explanation": "Providers must act within the skills their state license and protocols allow, so basic airway care continues while the paramedic unit is requested. A life threat does not expand a license, a family waiver cannot create legal authority, and a verbal order cannot authorize a skill that the state has not licensed at that level.",
    "id": 3
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "A paramedic reports a 3-year-old child with several bruises of different colors on the torso and a caregiver whose story does not match the injuries. Which action best fits the mandatory reporting duty?",
    "options": {
      "A": "Confront the caregiver about suspected abuse and leave the scene if the explanation is not convincing",
      "B": "Transport, share objective findings with hospital staff and file the required report in good faith",
      "C": "Wait for proof of abuse from a medical examination before involving any outside agency or the receiving hospital",
      "D": "Report only if the caregiver admits to the injuries during the paramedic's questioning"
    },
    "answer": "B",
    "explanation": "The standard is reasonable suspicion, so the paramedic transports, informs hospital staff and files the report, supported by good-faith immunity. Confronting the caregiver may endanger the child and the crew, waiting for proof defeats the purpose of reporting laws, and an admission is never required before a report is made.",
    "id": 4
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "A crew finds a 90-year-old man in cardiac arrest. His wife hands over a signed POLST form that declines CPR, and the name and date match his identification. What is the correct action?",
    "options": {
      "A": "Begin CPR for 2 minutes while verifying the form with a supervisor by phone",
      "B": "Start CPR because only a hospital physician can legally honor a portable order signed by another doctor",
      "C": "Defibrillate once as a precaution, then stop resuscitation when the family confirms the signed form is genuine",
      "D": "Honor the valid order, withhold resuscitation, support the family and document each verification step"
    },
    "answer": "D",
    "explanation": "A verified POLST is a medical order that the crew follows, while comforting the family and documenting. Starting CPR while checking contradicts the patient's wishes, portable orders are legally valid in the field, and a single shock before stopping is still resuscitation that the order refuses.",
    "id": 5
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "A crew posts a photograph of a motor vehicle crash on a social media account. The photo shows a clearly readable license plate and a patient's face. Which principle was most directly violated?",
    "options": {
      "A": "The negligence element of duty to act at the scene",
      "B": "The privacy rule protecting individually identifiable health information",
      "C": "The requirement to use plain language rather than codes during radio calls",
      "D": "The scope of practice limits for each provider level"
    },
    "answer": "B",
    "explanation": "Identifiable images of a patient are protected health information, and posting them is a privacy breach. Duty to act concerns responding to care, plain language concerns radio use, and scope of practice concerns which skills a licensed provider may perform, none of which a social media post violates.",
    "id": 6
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "An 80-year-old woman with a possible stroke refuses transport. She cannot state where she is or explain why she is refusing, and her speech is slurred. How should the paramedic judge her capacity?",
    "options": {
      "A": "Capacity appears impaired, so treat under implied consent and consult medical direction and her proxy",
      "B": "Capacity is intact because age alone never affects a patient's ability to refuse, so accept her refusal",
      "C": "Capacity is irrelevant because refusal rights apply equally to every alert patient",
      "D": "Capacity can be confirmed only by a psychiatrist after arrival at the hospital"
    },
    "answer": "A",
    "explanation": "Inability to understand, appreciate or communicate a choice suggests impaired capacity, so the crew treats and involves medical direction and the proxy. Age alone does not remove capacity but confusion does, refusal rights depend on capacity rather than alertness, and field providers must make a capacity judgment without waiting for a psychiatrist.",
    "id": 7
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "A paramedic drops off a patient in the emergency department waiting room, speaks to no clinician and leaves to take another call. Which legal concept is most likely to apply?",
    "options": {
      "A": "Battery, since the patient was moved from the ambulance without verbal agreement or any explanation",
      "B": "Defamation, since the patient's reputation was damaged in front of other people in the waiting room",
      "C": "Abandonment, since care ended without transfer to an equally or more qualified person",
      "D": "Sovereign immunity, which blocks every claim against a government agency crew"
    },
    "answer": "C",
    "explanation": "Abandonment is ending care without handing the patient to someone of equal or higher training, which is what happened here. Battery concerns unconsented touching, defamation concerns false statements, and sovereign immunity does not stop a claim against an individual for gross failure to transfer care.",
    "id": 8
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "A 12-year-old boy is hit by a car near his school, has a deformed thigh, and his parents cannot be reached. He is screaming in pain. How should the crew proceed?",
    "options": {
      "A": "Wait on scene until a parent or guardian arrives to sign a written consent form for treatment",
      "B": "Treat and transport under implied consent for the emergency and keep trying to reach the parents",
      "C": "Ask the school principal to sign the transport consent as the child's legal guardian and then begin care",
      "D": "Ask the boy to sign the consent form because he is old enough to read"
    },
    "answer": "B",
    "explanation": "A minor with a serious injury and no available parent receives emergency care under implied consent while contact attempts continue. Waiting for a signature delays lifesaving care, a principal is not a legal guardian for medical decisions, and a minor's signature does not meet the legal standard for consent.",
    "id": 9
  },
  {
    "domain": "ems_operations",
    "chapter": 1,
    "question": "A crew treats a woman who is a Jehovah's Witness and has capacity. She declines a blood transfusion but accepts all other care for her bleeding. Which approach best reflects the ethical principle of autonomy?",
    "options": {
      "A": "Tell the hospital she consented to everything because her condition is life threatening",
      "B": "Refuse to transport her until she agrees to accept every possible treatment",
      "C": "Give blood products anyway because beneficence outweighs any religious objection",
      "D": "Respect her informed decision, give all other care and tell the receiving team clearly"
    },
    "answer": "D",
    "explanation": "Autonomy means a capable patient may refuse specific treatments, and the crew gives the care she accepts and communicates her wishes. Falsely reporting consent is dishonest, withholding transport punishes her choice, and giving blood over her objection would be battery despite the good intention.",
    "id": 10
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "A paramedic realizes after completing a paper report that the patient's heart rate was recorded incorrectly. Which method of correction is appropriate?",
    "options": {
      "A": "Apply correction fluid over the number and write the right value on top of it",
      "B": "Cross out the error with one line, write the correct value, initial and date it",
      "C": "Tear out the page and rewrite a new report without any record of the original error",
      "D": "Leave the number as is and tell the receiving nurse about the mistake verbally"
    },
    "answer": "B",
    "explanation": "A single line with the corrected value, initials and date keeps the original legible and shows an honest correction. Correction fluid hides the original entry, destroying the page looks like concealment, and a verbal comment leaves the written record wrong and unreviewable.",
    "id": 11
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "A paramedic receives a verbal order for a medication dose that is higher than the protocol range for a 6-year-old child. What is the best response?",
    "options": {
      "A": "Administer the dose immediately because physicians' orders always override written protocol limits",
      "B": "Skip the order and give the standard adult dose without telling the physician",
      "C": "Wait silently until the hospital arrival and ask the nurse to review the order",
      "D": "Repeat the order back, state the concern and ask the physician to confirm the dose"
    },
    "answer": "D",
    "explanation": "Repeating the order back and questioning a dose that appears unsafe protects the child and keeps the paramedic responsible for the final action. Following any order without question can cause harm, substituting an adult dose is dangerous, and staying silent delays correction until after the child has received the drug.",
    "id": 12
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "A crew arrives with a patient who has a suspected STEMI. Which statement belongs in the first sentence of the radio report to the hospital?",
    "options": {
      "A": "The alert type, such as STEMI, along with age, sex and estimated arrival time",
      "B": "The name of the patient and the street address where the patient lives with family",
      "C": "The complete past medical history and every medication the patient takes each day at home",
      "D": "A description of how the dispatcher gave the original address to the crew"
    },
    "answer": "A",
    "explanation": "Naming the alert, age, sex and arrival time lets the hospital activate the right team immediately. Patient names and addresses should not be broadcast on open channels, a full history belongs later in the report, and dispatch details do not help the hospital prepare.",
    "id": 13
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "A paramedic wants to document a patient's behavior accurately after a suspected alcohol overdose. Which statement is the best objective entry?",
    "options": {
      "A": "The patient was drunk and being difficult during assessment",
      "B": "The patient is a typical alcoholic who refuses to cooperate with care or transport",
      "C": "The patient has an odor of alcohol, slurred speech and cannot walk without help",
      "D": "The patient was faking confusion to avoid transport to the hospital and the bill"
    },
    "answer": "C",
    "explanation": "Recording observed findings such as odor, speech and gait is objective and verifiable. Calling a patient drunk, an alcoholic or a faker states a conclusion or opinion that may be wrong and can be used against the crew in a legal review.",
    "id": 14
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "A service tracks how often patients with suspected STEMI receive a 12-lead ECG within 10 minutes of patient contact. Which term best describes this measure?",
    "options": {
      "A": "A clinical quality indicator that supports continuous quality improvement",
      "B": "A legal disclaimer protecting the agency from liability claims after poor patient outcomes",
      "C": "A standing order allowing paramedics to bypass online medical direction for every patient",
      "D": "A scope-of-practice restriction defined by the National Registry"
    },
    "answer": "A",
    "explanation": "A defined, timed measure of care tracked across calls is a clinical indicator used in continuous quality improvement. A disclaimer, a standing order and a scope restriction are different concepts that do not measure performance over many patients.",
    "id": 15
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "A radio is being used at a multi-agency fire where several departments are present. Which communication practice is recommended?",
    "options": {
      "A": "Use each agency's own ten-codes so that messages are as short and fast as possible on air",
      "B": "Keep the microphone pressed against the lips to prevent any background noise from entering the radio",
      "C": "Use names of patients so that receiving hospitals can identify them quickly on arrival",
      "D": "Use plain language and closed-loop communication to prevent misunderstanding between agencies"
    },
    "answer": "D",
    "explanation": "Plain language and repeat-back reduce confusion when agencies use different codes. Agency-specific codes can mean different things, patient names should not be sent on open channels, and the microphone is best held a few inches from the mouth.",
    "id": 16
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "A paramedic is writing a late entry to the report two days after a call when additional information became available. What is the proper approach?",
    "options": {
      "A": "Alter the original entry so it looks as if the information was included from the start",
      "B": "Do not add anything because reports cannot be changed once signed",
      "C": "Add an addendum marked with the current date and time and the writer's identity",
      "D": "Ask the patient to dictate a replacement narrative and sign it"
    },
    "answer": "C",
    "explanation": "A dated and identified addendum preserves the original and adds new facts honestly. Changing the original to hide the timing looks like falsification, refusing to add important information leaves the record incomplete, and the patient does not write the paramedic's report.",
    "id": 17
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "A medical director reviews a cardiac arrest call and discovers that a paramedic gave a medication incorrectly because two vials looked alike. Which response best fits a just culture?",
    "options": {
      "A": "Suspend the paramedic permanently without reviewing how the vials were stored",
      "B": "Coach the paramedic and redesign storage to separate look-alike vials",
      "C": "Publish the paramedic's name to the whole agency as a warning to others",
      "D": "Ignore the event since no permanent harm resulted and nothing needs to change"
    },
    "answer": "B",
    "explanation": "An honest error caused by look-alike packaging leads to coaching and a system fix that prevents recurrence. Permanent suspension ignores system causes, ignoring the event wastes a learning opportunity, and public shaming discourages reporting of future errors.",
    "id": 18
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "Which radio report best fits the recommended format for a 45-year-old woman with an asthma exacerbation?",
    "options": {
      "A": "A long story beginning with her childhood diagnosis and each past emergency department visit she made",
      "B": "A message of patient name, home address and phone number with no clinical details at all",
      "C": "A statement that the crew is bringing a patient and will explain on arrival",
      "D": "Age, sex, complaint, vital signs, treatments given and response, plus estimated arrival time"
    },
    "answer": "D",
    "explanation": "A radio report should briefly give age, sex, complaint, findings, treatment and arrival time so the hospital can prepare. A long history wastes air time, identifiers without clinical content are useless and inappropriate, and saying nothing about the patient prevents preparation.",
    "id": 19
  },
  {
    "domain": "ems_operations",
    "chapter": 2,
    "question": "An EMT hands off a trauma patient to the emergency department by saying only, \"Car crash, he's stable.\" Which element of an effective report is most clearly missing?",
    "options": {
      "A": "A structured summary of mechanism, injuries, vital signs and treatments given",
      "B": "A description of the make, model and color of the vehicle involved in the crash",
      "C": "The medical director's personal opinion about the patient's insurance coverage and billing",
      "D": "A comment on the quality of the roads where the crash occurred"
    },
    "answer": "A",
    "explanation": "A structured handoff such as MIST gives mechanism, injuries, signs and treatment so the team can act. Vehicle make, insurance opinions and road quality do not guide immediate care and do not belong in a clinical handoff.",
    "id": 20
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "A crew is dispatched to a reported domestic dispute where a man with a knife is threatening his partner. Police have not yet arrived. What is the best action for the crew?",
    "options": {
      "A": "Enter the home quietly to remove the injured partner before the situation escalates",
      "B": "Walk up to the front door and attempt to negotiate with the man",
      "C": "Park the ambulance in front of the door and wait to hear gunshots",
      "D": "Stage at a safe distance out of sight until law enforcement secures the scene"
    },
    "answer": "D",
    "explanation": "Staging until law enforcement makes the scene safe protects the crew, who cannot help anyone if injured. Entering quietly or negotiating exposes the crew to an armed person without training or cover, and parking at the door puts the ambulance in the line of danger and blocks the exit.",
    "id": 21
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "At a roadway crash scene on a two-lane highway, which ambulance placement best protects the crew and patients from traffic?",
    "options": {
      "A": "Park far past the crash on the opposite shoulder with all warning lights turned off",
      "B": "Park directly in front of the wrecked car with the rear doors facing oncoming traffic lanes",
      "C": "Park beyond the crash in the fend-off position with wheels turned away from the work area",
      "D": "Park on the road centerline so that other vehicles are forced to stop and wait their turn"
    },
    "answer": "C",
    "explanation": "Positioning the ambulance angled in the lane as a barrier, wheels turned away from the work area, shields the crew from approaching traffic. Turning lights off reduces visibility, parking with doors facing traffic exposes the crew, and blocking the centerline creates a second hazard.",
    "id": 22
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "A paramedic looks through binoculars at a truck leaking fluid and sees an orange rectangular panel with a four-digit number. What is the best use of that number?",
    "options": {
      "A": "Estimate the weight of the cargo and the tank volume from the number printed on the panel",
      "B": "Look up the number in the yellow pages of the Emergency Response Guidebook to find the guide",
      "C": "Assume the number is the phone number for the shipping company and call it right away",
      "D": "Ignore the number because only the placard color and symbol matter to responders at the scene"
    },
    "answer": "B",
    "explanation": "The four-digit UN number identifies the specific material and leads to a response guide in the guidebook's yellow-bordered pages. It is not a weight, a phone number or a number to ignore, since color shows only the hazard class and not the exact substance.",
    "id": 23
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "On an NFPA 704 diamond, which color section shows the flammability rating?",
    "options": {
      "A": "The red section at the top of the diamond",
      "B": "The blue section on the left side of the diamond",
      "C": "The yellow section on the right side of the diamond",
      "D": "The white section at the bottom of the diamond"
    },
    "answer": "A",
    "explanation": "Red at the top shows the flammability rating on a scale from 0 to 4. Blue at the left shows health hazard, yellow on the right shows instability or reactivity, and white at the bottom carries special notices such as water-reactive or oxidizer symbols.",
    "id": 24
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "A hazmat incident commander establishes three zones. Where should a non-hazmat EMS crew treat patients after they have been decontaminated?",
    "options": {
      "A": "The hot zone near the leak so that treatment can start immediately",
      "B": "The warm zone inside the decontamination corridor to save time",
      "C": "The cold zone, which is the clean support area",
      "D": "The edge of the hot zone where contamination is lowest"
    },
    "answer": "C",
    "explanation": "The cold zone is the clean area for command, treatment and transport. The hot zone holds the contaminant and requires specialized protection, the warm zone is for decontamination, and the edge of the hot zone is still contaminated and unsafe for untrained crews.",
    "id": 25
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "A 38-year-old farm worker collapses inside a manure pit, and a coworker climbs down to help but also collapses. What should the first-arriving EMS crew do?",
    "options": {
      "A": "Enter the pit quickly with a flashlight and a bandana over the face to pull both men out",
      "B": "Stay out, request a confined space rescue team and prepare for care after removal",
      "C": "Lower a rope and ask a willing bystander to climb down and tie it to both men",
      "D": "Open the pit cover wider and wait several minutes for the gas to clear before entering"
    },
    "answer": "B",
    "explanation": "Confined spaces with toxic gas or low oxygen kill would-be rescuers, so the crew stays out and requests a trained team. Entering, sending a bystander or waiting passively all risk more victims, and an uncontrolled attempt to ventilate the pit does not make it safe to enter.",
    "id": 26
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "A patient has been trapped under a collapsed wall for 4 hours with both legs crushed. The paramedic expects the rescuers to release the pressure soon. What preparation best reduces the risk of a life-threatening complication?",
    "options": {
      "A": "Remove the patient's shoes and socks to inspect the skin and pulses of both feet before release",
      "B": "Give a large amount of oral water so that the patient is fully hydrated before release",
      "C": "Place the patient supine with the legs elevated above the heart and withhold any fluid until release",
      "D": "Start IV fluid, apply cardiac monitoring and prepare treatment for hyperkalemia before release"
    },
    "answer": "D",
    "explanation": "Crush syndrome can cause sudden hyperkalemia and arrhythmia on release, so fluid, monitoring and readiness to treat potassium are essential. Inspecting feet, giving oral water or raising the legs without fluids does not address the metabolic danger.",
    "id": 27
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "A paramedic is called to a basement apartment where three residents have headaches and nausea, and a small generator is running nearby. Which hazard is most likely?",
    "options": {
      "A": "Carbon monoxide gas from the running generator burning fuel",
      "B": "Hydrogen sulfide gas released from a nearby sewer line",
      "C": "Methane gas collecting from decomposing manure in the room",
      "D": "Chlorine gas formed by mixing two household cleaning products"
    },
    "answer": "A",
    "explanation": "A running generator near living space with several people having headache and nausea strongly suggests carbon monoxide. Hydrogen sulfide and methane come from sewers, manure and swamps, and chlorine comes from pool or cleaning chemicals, none of which fit this scene.",
    "id": 28
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "At a tactical scene, the crew takes shelter behind a closed car door during gunfire. Which term best describes this protection?",
    "options": {
      "A": "Cover, because the door is solid enough to stop bullets fired from a handgun or rifle",
      "B": "Concealment, because the door hides the crew but does not stop bullets",
      "C": "Decontamination, because the door shields the crew from airborne chemical contaminants and vapors",
      "D": "Staging, because the crew is holding at a safe location until called"
    },
    "answer": "B",
    "explanation": "A car door hides the crew from view but does not stop bullets, which is concealment. Cover is solid material such as an engine block or masonry wall that actually stops gunfire, decontamination removes contaminants, and staging is holding at a safe location.",
    "id": 29
  },
  {
    "domain": "ems_operations",
    "chapter": 3,
    "question": "A firefighter at a structure fire has rested for 15 minutes in rehab, but still feels chest tightness and has a heart rate of 128. What is the correct decision?",
    "options": {
      "A": "Return the firefighter to duty after drinking a bottle of water and resting a little longer",
      "B": "Allow the firefighter to return after applying a cold pack to the neck and chest",
      "C": "Evaluate further with a monitor and transport rather than return to fire duty",
      "D": "Remove the helmet and send the firefighter home alone on public transport to rest"
    },
    "answer": "C",
    "explanation": "Persistent chest tightness and a rapid pulse after rest require a cardiac evaluation and possible transport. Returning the firefighter to duty after water or a cold pack risks cardiac arrest, and sending the person home alone leaves an unstable condition untreated.",
    "id": 30
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "A driver responds to a low-priority call for a stable patient with a minor complaint. Which approach best reflects safe emergency vehicle operation?",
    "options": {
      "A": "Respond without emergency warning devices, obeying traffic laws and driving with due regard for safety",
      "B": "Use lights and siren anyway because every ambulance response is an emergency requiring maximum possible speed",
      "C": "Drive well above the speed limit but turn off the siren to avoid alarming other drivers nearby",
      "D": "Run red lights without slowing down to arrive faster and make up for earlier delays on the shift"
    },
    "answer": "A",
    "explanation": "A low-priority call does not justify the added crash risk of emergency driving, so the crew obeys traffic laws and drives with due regard. Using warning devices for every call raises risk without benefit, speeding with the siren off is dangerous, and running red lights violates due regard.",
    "id": 31
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "A crew picks up a patient from a small hospital for transfer to a cardiac center. Which action should occur before leaving the sending facility?",
    "options": {
      "A": "Accept the patient without a report because the receiving center will provide all needed information",
      "B": "Skip the equipment check to avoid delaying the transfer",
      "C": "Assess the patient, review infusions and records, and obtain a report from the sending nurse",
      "D": "Remove all IV lines to make transport easier for the crew"
    },
    "answer": "C",
    "explanation": "The crew must treat the patient as new, performing an assessment, checking infusions and getting a verbal report so there are no surprises. Accepting without a report, skipping the equipment check and removing IV lines would all place the patient at risk during transport.",
    "id": 32
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "A paramedic must decide whether a helicopter will help a patient 90 miles from a trauma center. Which factor most supports requesting air transport?",
    "options": {
      "A": "The patient is stable with a minor laceration and a normal set of vital signs at the scene",
      "B": "The ground ambulance can reach the trauma center faster than the helicopter can launch and land",
      "C": "The helicopter is available without any cost to the patient, the agency or the insurance company",
      "D": "The patient has a time-critical injury and ground transport takes much longer than flight"
    },
    "answer": "D",
    "explanation": "Air medical transport is justified when the patient needs time-sensitive care and the flight will be significantly faster than ground transport. A minor injury does not need a helicopter, ground transport that is quicker makes air unnecessary, and availability or cost alone is not a clinical reason.",
    "id": 33
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "A crew is preparing a landing zone for a helicopter at night. Which action is correct?",
    "options": {
      "A": "Mark the area with road flares to make it more visible to the pilot flying overhead",
      "B": "Keep the area clear of obstacles and wires and use lights as directed by the aircrew",
      "C": "Allow spectators to stand along the edge of the landing area to watch the helicopter land",
      "D": "Stand directly under the approaching aircraft with a flashlight to guide it down to the ground"
    },
    "answer": "B",
    "explanation": "A safe landing zone is clear and marked with lights according to the aircrew's instruction. Flares create a fire hazard, standing under the aircraft is dangerous, and spectators in the area are exposed to rotor wash and debris.",
    "id": 34
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "At a mass casualty incident, a 30-year-old man is not walking, has a respiratory rate of 34 and no other assessment yet. According to START, how should he be categorized?",
    "options": {
      "A": "Minor, because he is awake and not visibly bleeding",
      "B": "Deceased or expectant, because he cannot walk to the treatment area",
      "C": "Immediate, because his respiratory rate is above 30 per minute",
      "D": "Delayed, because he is breathing and has not yet been tagged"
    },
    "answer": "C",
    "explanation": "A respiratory rate above 30 breaths per minute in a patient who cannot walk places the patient in the immediate category without further steps. Minor is for those who can walk, deceased or expectant is for those who do not breathe after the airway is opened, and delayed requires adequate breathing and perfusion and command following.",
    "id": 35
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "Which patient should be labeled immediate when using JumpSTART triage for children?",
    "options": {
      "A": "A 4-year-old with a respiratory rate of 50 breaths per minute",
      "B": "A child who is walking and holding a bandaged arm while talking calmly with a parent",
      "C": "A 7-year-old with a respiratory rate of 24 breaths per minute who is alert and cooperative",
      "D": "A 6-year-old with a deformed leg and an obvious fracture who cries and talks to the crew"
    },
    "answer": "A",
    "explanation": "JumpSTART treats a respiratory rate above 45 or below 15 as immediate, so a child breathing 50 times a minute qualifies. A child who walks is minor, and a child with a normal rate who is alert and talking with a leg injury is typically delayed.",
    "id": 36
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "In the Incident Command System, which person has the authority to stop unsafe actions at the scene?",
    "options": {
      "A": "The public information officer who speaks to the news media",
      "B": "The safety officer who monitors hazards for all responders",
      "C": "The staging area manager who holds arriving units until needed",
      "D": "The finance section chief who tracks costs and contracts"
    },
    "answer": "B",
    "explanation": "The safety officer monitors hazards and has the authority to stop any operation that endangers responders. The public information officer handles communication with the media, the finance chief tracks costs, and the staging manager holds units until they are needed, and none of them hold stop-work authority.",
    "id": 37
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "A supervisor in an incident is responsible for 14 people. Which ICS principle is being violated?",
    "options": {
      "A": "Unity of command, since each person must report to only one supervisor in the structure",
      "B": "Common terminology, since all responders must use plain language rather than agency codes",
      "C": "Integrated communications, since all responders must share radio channels and the same frequency",
      "D": "Manageable span of control, since a supervisor should lead about 3 to 7 people"
    },
    "answer": "D",
    "explanation": "A supervisor should manage about 3 to 7 people, and 14 exceeds a manageable span of control. Unity of command concerns each person having one supervisor, common terminology concerns plain language, and integrated communications concerns shared radio systems, none of which is described here.",
    "id": 38
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "The first ambulance arrives at a tornado scene with about 30 injured people. What should the paramedic do first after ensuring safety?",
    "options": {
      "A": "Declare a mass casualty incident, establish command and request resources",
      "B": "Begin full treatment on the nearest patient and ignore the others until more help arrives",
      "C": "Ask each patient for a detailed medical history and medication list before any triage begins",
      "D": "Wait quietly for the next crew to arrive before taking any action at the scene"
    },
    "answer": "A",
    "explanation": "The first-arriving unit declares the MCI, takes command and requests resources so the system can mobilize. Treating one patient fully delays everyone else, collecting detailed histories wastes time, and waiting without acting loses the early minutes when organization matters most.",
    "id": 39
  },
  {
    "domain": "ems_operations",
    "chapter": 4,
    "question": "A paramedic must transport a patient with a suspected pneumothorax by helicopter at a high altitude. Which physical principle explains why the pneumothorax may worsen?",
    "options": {
      "A": "Gases contract as the temperature rises inside the warm cabin",
      "B": "Gases expand as ambient pressure falls with increasing altitude",
      "C": "Water vapor condenses on the chest wall during the flight",
      "D": "Oxygen becomes denser and more available as the aircraft climbs"
    },
    "answer": "B",
    "explanation": "Boyle's law states that the volume of a gas rises as pressure falls, so trapped pleural air expands at altitude and can become a tension pneumothorax. Gases do not contract with cabin heat, condensation does not enlarge a pneumothorax, and oxygen becomes less available, not denser.",
    "id": 40
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "A paramedic arrives at a motorcycle crash and finds a conscious man with bright red blood pumping from a wound on the thigh. According to the XABCDE sequence, what is the first priority?",
    "options": {
      "A": "Open the airway with a head-tilt chin-lift maneuver before touching anything else on the patient",
      "B": "Control the exsanguinating hemorrhage with a tourniquet or direct pressure",
      "C": "Check blood glucose to rule out hypoglycemia as a cause of the patient's current condition",
      "D": "Apply a cervical collar and long board before any other intervention is performed on the patient"
    },
    "answer": "B",
    "explanation": "In XABCDE, life-threatening external bleeding is addressed first because it can cause death faster than airway problems in a conscious patient. Opening the airway is unnecessary in a patient who is talking, glucose checks belong later, and a collar must not delay bleeding control.",
    "id": 41
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "A 5-year-old child is seen from the doorway. She is limp, breathing quickly without retractions, and her skin is pale and mottled. Using the Pediatric Assessment Triangle, which problem is most likely?",
    "options": {
      "A": "Shock, because appearance and skin circulation are abnormal while breathing is not",
      "B": "Upper airway obstruction, because the child shows noisy, labored breathing with retractions and stridor",
      "C": "Respiratory failure, because the child is breathing too slowly and too weakly to survive",
      "D": "Stable minor illness, because the child is breathing quickly without retractions and needs no treatment"
    },
    "answer": "A",
    "explanation": "An abnormal appearance with abnormal skin circulation and normal work of breathing points to shock. Airway obstruction and respiratory failure require abnormal work of breathing, and a child who is limp and mottled is not stable.",
    "id": 42
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "A patient opens the eyes to a loud voice, speaks in confused sentences and obeys a command to squeeze the hand. What is the Glasgow Coma Scale score?",
    "options": {
      "A": "A score of 12, because the patient is confused and eyes open only to pain",
      "B": "A score of 14, because the patient is confused but opens the eyes by herself",
      "C": "A score of 13, from eyes 3, verbal 4 and motor 6",
      "D": "A score of 11, because the patient is confused and withdraws from pain"
    },
    "answer": "C",
    "explanation": "Eye opening to voice scores 3, confused conversation scores 4 and obeying commands scores 6, for a total of 13. The other totals would require a different eye, verbal or motor response than the one described.",
    "id": 43
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "A 52-year-old woman has sudden left arm weakness and slurred speech. She went to bed at 2200 and woke at 0600 with symptoms. What time should be recorded as the last known well?",
    "options": {
      "A": "0600, the time when she woke and first noticed the symptoms",
      "B": "0630, the time when the crew arrived on the scene",
      "C": "0000, midnight, because it is halfway through the night",
      "D": "2200, the time when she was last seen without any symptoms"
    },
    "answer": "D",
    "explanation": "Last known well is the last time the patient was known to be free of symptoms, which is bedtime when symptoms are discovered after waking. The time of waking, the crew's arrival and an average of the night do not mark the last normal time.",
    "id": 44
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "A 6-year-old child weighs 20 kg and has signs of hypovolemic shock. Using a bolus of 20 mL per kg, what volume should the paramedic give first?",
    "options": {
      "A": "200 mL, which equals only 10 mL per kg of body weight",
      "B": "400 mL, which equals 20 mL per kg of body weight",
      "C": "600 mL, which equals 30 mL per kg of body weight",
      "D": "1000 mL, which equals 50 mL per kg of body weight"
    },
    "answer": "B",
    "explanation": "A 20 mL per kg bolus for a 20 kg child is 400 mL. The smaller volume would be 10 mL per kg, the larger values would be 30 mL per kg and 50 mL per kg, which risk fluid overload and are not the initial bolus in a child.",
    "id": 45
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "An older adult takes a beta blocker and has a blood loss from a gastrointestinal bleed. Her heart rate is 76 and her skin is pale and cool. Why might the heart rate be misleading?",
    "options": {
      "A": "Older adults never develop tachycardia in any type of shock because of age-related heart changes",
      "B": "Beta blockers cause an overdose reaction that makes the patient unable to speak or answer",
      "C": "Beta blockers increase blood volume and raise the pressure by themselves during any bleeding",
      "D": "Beta blockers prevent the heart rate from rising as the body compensates for shock"
    },
    "answer": "D",
    "explanation": "Beta blockers blunt the heart rate response, so a normal pulse can hide compensated shock. The drug does not increase blood volume, it does not by itself cause speech loss, and older adults without beta blockers often still develop tachycardia.",
    "id": 46
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "A 72-year-old man has a respiratory rate of 24, a heart rate of 108, a temperature of 38.8 degrees Celsius and a systolic blood pressure of 96 mmHg with new confusion. Which problem should the paramedic suspect and communicate to the hospital?",
    "options": {
      "A": "Sepsis, so a sepsis alert should be given to the hospital",
      "B": "Acute stroke alone, with no systemic cause for the findings",
      "C": "Simple dehydration that is not an emergency and needs no alert",
      "D": "Hypoglycemia from an insulin overdose, with no infection involved at all"
    },
    "answer": "A",
    "explanation": "Fever, tachycardia, rapid breathing, low blood pressure and new confusion fit sepsis and meet qSOFA criteria for an alert. Hypoglycemia would not explain fever, a stroke would not explain the systemic changes, and dehydration alone does not warrant dismissal in this patient.",
    "id": 47
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "A 4-year-old with asthma has been breathing hard for hours. He is now quiet, his respiratory rate has dropped from 48 to 16, his lips are blue and he is drowsy. What does this represent?",
    "options": {
      "A": "Improvement because his respiratory rate is now normal for an adult and he is resting",
      "B": "Panic from the ambulance sirens and strangers that will resolve in a few minutes",
      "C": "Respiratory failure and impending arrest, requiring immediate ventilatory support",
      "D": "A normal response to the albuterol given by his mother earlier in the afternoon"
    },
    "answer": "C",
    "explanation": "A falling rate with cyanosis and drowsiness in a child who was working hard shows exhaustion and failure. An adult rate does not apply to a child, fear does not cause cyanosis and sleepiness, and albuterol improves breathing rather than causing this picture.",
    "id": 48
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "What is the lower limit of normal systolic blood pressure for a 4-year-old child, using the formula 70 plus twice the age in years?",
    "options": {
      "A": "74 mmHg, the limit used for a child who is 2 years old",
      "B": "70 mmHg, the limit used for infants without any age adjustment",
      "C": "90 mmHg, the limit used for children over 10 years and adults",
      "D": "78 mmHg, which is 70 plus twice the age of 4 years"
    },
    "answer": "D",
    "explanation": "Seventy plus twice 4 equals 78 mmHg, so below that value is hypotension. Seventy is the infant limit without the age adjustment, 74 would apply to a 2-year-old, and 90 mmHg is the limit for children over 10 years and adults.",
    "id": 49
  },
  {
    "domain": "clinical_judgment",
    "chapter": 5,
    "question": "A paramedic is evaluating a pregnant patient at 34 weeks who is lying supine, with a blood pressure of 82 over 50 and a heart rate of 116 after a fall. What is the best immediate action?",
    "options": {
      "A": "Have her sit upright to increase her blood pressure through the effect of gravity on blood",
      "B": "Place her in the left lateral position or displace the uterus to the left",
      "C": "Give a rapid bolus of 2 liters of fluid before changing her position or doing anything else",
      "D": "Place her flat on her back with the legs elevated to improve venous return to the heart"
    },
    "answer": "B",
    "explanation": "In the second half of pregnancy the uterus can compress the inferior vena cava, so left lateral positioning or manual uterine displacement relieves hypotension. Sitting upright and lying flat do not remove the compression, and a large fluid bolus is not the first step.",
    "id": 50
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A paramedic is treating a 64-year-old man with chest discomfort who says it started while shoveling snow, worsens with exertion and eases with rest. Which part of the OPQRST mnemonic has the paramedic just explored?",
    "options": {
      "A": "Quality and severity, because the patient described how strongly the pain feels",
      "B": "Region and radiation, because the paramedic identified where the pain is located",
      "C": "Provocation and palliation, because the paramedic learned what worsens and relieves the discomfort",
      "D": "Time, because the paramedic established exactly how long the discomfort has lasted since it first began"
    },
    "answer": "C",
    "explanation": "The details that exertion worsens the discomfort and rest relieves it are the provocation and palliation elements. Quality asks how the pain feels in the patient's own words, severity asks for a number on a scale, region and radiation ask where it is and whether it travels, and time asks for duration and pattern, and none of those were described in this statement.",
    "id": 51
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A 6-year-old girl who fell from a bicycle is alert and crying. Her heart rate is 118, respiratory rate is 24 and systolic blood pressure is 80 mmHg. Using the standard formula for the minimum acceptable pressure in children, how should the medic interpret the pressure?",
    "options": {
      "A": "Normal, because 80 is close enough to the minimum of 82 for her age",
      "B": "Normal, because any pressure of 80 mmHg or higher is acceptable in a child older than 5",
      "C": "Abnormal, because children should always be assessed against the adult minimum of 90 mmHg systolic",
      "D": "Low, because the minimum is 70 plus twice the age in years, which equals 82 mmHg"
    },
    "answer": "D",
    "explanation": "Seventy plus twice the age gives 82 mmHg for a 6-year-old, so a pressure of 80 is below the floor and warrants close attention to perfusion and a search for hidden injury. Calling it close enough to normal ignores the formula, an unconditional cutoff of 80 does not exist for children, and applying the adult minimum of 90 would wrongly flag many healthy younger children.",
    "id": 52
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A 78-year-old woman with a history of hypertension was found sitting on the floor after dizziness. Supine pressure is 128/74 with a pulse of 82. After sitting for 2 minutes, her pressure is 98/60 with a pulse of 104 and she feels faint. How should the medic interpret this?",
    "options": {
      "A": "A positive orthostatic result suggesting volume depletion or medication effect, so lay her flat and reassess",
      "B": "A negative orthostatic result, because her pulse rose by fewer than 30 beats per minute",
      "C": "An expected finding for older adults that requires no further evaluation or treatment",
      "D": "An unreliable result because orthostatic measurements cannot be performed on patients older than 75 years of age"
    },
    "answer": "A",
    "explanation": "A systolic fall of 30, a diastolic fall of 14 and a pulse rise of 22 with symptoms all meet criteria for a positive result, which points to volume depletion, bleeding or a drug effect. The threshold for the pulse rise is 20, not 30, symptoms plus numbers are never merely expected, and no age cutoff prohibits the test in a stable patient.",
    "id": 53
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A medic uses a pulse oximeter on a patient found unresponsive in a closed garage with a running car. The oximeter reads 99 percent on room air, yet the patient has cherry-red skin and labored breathing. What is the best interpretation?",
    "options": {
      "A": "The patient has normal oxygenation, so the unresponsiveness likely comes from another cause such as hypoglycemia",
      "B": "The reading may be falsely high because carbon monoxide mimics oxygenated hemoglobin, so give high-flow oxygen",
      "C": "The reading is falsely low because of poor perfusion, and no treatment is needed",
      "D": "The device is working properly, so oxygen should be withheld to avoid hyperoxia"
    },
    "answer": "B",
    "explanation": "Standard two-wavelength oximetry cannot tell carboxyhemoglobin from oxyhemoglobin, so the number looks normal while tissues are starved, and the right response is high-concentration oxygen. Accepting the reading as proof of normal oxygenation misses the exposure history, poor perfusion would lower rather than raise the reading, and withholding oxygen from a poisoned patient would be harmful.",
    "id": 54
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A 45-year-old woman with asthma is wheezing and tiring. Her capnography waveform shows a slanted upstroke and a curved plateau resembling a shark fin, with an ETCO2 of 52 mmHg. What does this finding most strongly suggest?",
    "options": {
      "A": "Airway obstruction with early hypoventilation, which warrants prompt bronchodilator treatment and close observation for fatigue",
      "B": "Pulmonary embolism, because a high ETCO2 is characteristic of obstructed pulmonary arteries",
      "C": "Hyperventilation from anxiety, which should be treated with coaching and reassurance",
      "D": "Esophageal placement of a supraglottic airway, so the device should be removed immediately"
    },
    "answer": "A",
    "explanation": "The shark fin pattern reflects uneven emptying through narrowed airways, and a rising ETCO2 in a tiring asthmatic signals impending respiratory failure. A pulmonary embolism typically lowers ETCO2 by creating dead space, anxiety lowers it as well, and an esophageal placement produces a flat or absent waveform rather than a shark fin.",
    "id": 55
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A 52-year-old man with chest pain has an ECG monitor showing a regular rhythm. The medic wants a 12-lead and places the V4 electrode just below the clavicle on the left. What is the most likely consequence?",
    "options": {
      "A": "A normal tracing, since electrode height has no effect on the waveform",
      "B": "Loss of the limb lead signals only, with the chest tracing unaffected",
      "C": "Distorted precordial waveforms that may hide or mimic ST changes",
      "D": "Automatic correction by the monitor, which relocates the lead digitally"
    },
    "answer": "C",
    "explanation": "Precordial leads must sit at fixed anatomic landmarks, and V4 belongs in the fifth intercostal space at the midclavicular line, so a misplaced electrode can falsely produce or mask ST-segment and R-wave changes. Electrode height does matter, limb leads are separate electrodes unaffected by this error, and no monitor can digitally relocate a misplaced electrode.",
    "id": 56
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A 29-year-old man is found altered with a respiratory rate of 6 per minute, pinpoint pupils and a pulse oximetry reading of 84 percent. Capnography would most likely show which finding?",
    "options": {
      "A": "A markedly low ETCO2 below 20 mmHg because of overbreathing",
      "B": "A markedly elevated ETCO2 above 60 mmHg because of hypoventilation",
      "C": "An absent waveform because the patient is still breathing spontaneously",
      "D": "A normal ETCO2 of 38 mmHg because opioids do not affect ventilation"
    },
    "answer": "B",
    "explanation": "Slow, shallow breathing from an opioid causes carbon dioxide retention, and the waveform is preserved but the number climbs well above 45 mmHg. An absent waveform would indicate no exhaled gas, a very low value occurs with overbreathing or poor perfusion, and opioids certainly do suppress the drive to breathe.",
    "id": 57
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A medic assesses a 34-year-old woman complaining of dizziness and finds the glucose is 52 mg/dL. She is alert, can swallow and tells the medic she skipped lunch. Which action is most appropriate?",
    "options": {
      "A": "Obtain a 12-lead ECG before any treatment because arrhythmia is more likely",
      "B": "Give oral glucose, then recheck the glucose in a short interval and reassess symptoms",
      "C": "Withhold any treatment because her glucose of 52 mg/dL is still above the seizure threshold",
      "D": "Start an infusion of normal saline at a wide-open rate for volume resuscitation"
    },
    "answer": "B",
    "explanation": "A symptomatic, alert patient who can protect her airway and swallow safely is treated with oral carbohydrate, followed by a recheck. A 12-lead may be reasonable later but should not delay a quick fix, a glucose of 52 is hypoglycemia that warrants treatment when symptoms are present, and a wide-open saline infusion does nothing for a low glucose.",
    "id": 58
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A trauma patient has a heart rate of 128 and a systolic pressure of 104 mmHg. Which calculation best supports the concern for hidden shock despite the acceptable pressure?",
    "options": {
      "A": "A calculated mean arterial pressure above 100 mmHg, which would suggest adequate perfusion here",
      "B": "A pulse pressure that is wider than 60 mmHg on recheck",
      "C": "A respiratory rate that is slower than 12 per minute",
      "D": "A shock index of about 1.2, calculated as heart rate divided by systolic pressure"
    },
    "answer": "D",
    "explanation": "Dividing 128 by 104 gives about 1.2, well above the 0.9 to 1.0 range that marks significant hypoperfusion even when the pressure looks acceptable. Her MAP cannot be above 100 with a systolic of 104, a wide pulse pressure would not signal shock, and a respiratory rate below 12 is not part of that calculation.",
    "id": 59
  },
  {
    "domain": "clinical_judgment",
    "chapter": 6,
    "question": "A 70-year-old man taking a beta blocker has bled from a laceration for 20 minutes. His pulse is 72, pressure 92/58 and skin is pale and cool. Which statement best reflects safe interpretation?",
    "options": {
      "A": "His normal pulse excludes significant blood loss, so any further workup and rapid transport are unnecessary right now",
      "B": "Beta blockade can mask the expected tachycardia, so the low pressure and poor perfusion indicate probable shock",
      "C": "His age lowers his risk of shock because older adults tolerate blood loss well",
      "D": "The pressure is acceptable because geriatric patients normally run lower pressures"
    },
    "answer": "B",
    "explanation": "Beta blockers blunt the heart rate response, so a normal pulse is falsely reassuring, and the combination of a drop in pressure, pallor and cool skin points to shock. Older adults tolerate blood loss poorly, a pressure of 92 is low for a patient whose baseline is likely higher, and a normal pulse certainly does not exclude bleeding.",
    "id": 60
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "A medic arrives to find an unresponsive 52-year-old man with the smell of alcohol. The partner says \"he is just drunk.\" The medic checks the glucose and finds it is 28 mg/dL. Which cognitive error did the partner's statement represent?",
    "options": {
      "A": "Availability bias, because alcohol was recently implicated in a similar call",
      "B": "Framing effect, because the dispatcher described the patient's symptoms unfairly",
      "C": "Confirmation bias, because the partner ignored all data that contradicted the theory",
      "D": "Anchoring on the first impression, which delayed the search for a treatable cause"
    },
    "answer": "D",
    "explanation": "The partner locked onto the odor of alcohol and stopped looking, which is anchoring, and the glucose check shows how that error hides a treatable problem. Availability bias requires a recent, vivid prior case driving the guess, framing effect depends on how the case is presented, and confirmation bias would involve actively seeking supportive data after a theory was formed.",
    "id": 61
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "A 40-year-old man fell from a ladder. He has brisk bleeding from an open forearm fracture, a respiratory rate of 30 and absent breath sounds on the right with a rising heart rate and distended neck veins. Which problem should be addressed first after controlling the hemorrhage?",
    "options": {
      "A": "Splinting the forearm fracture to reduce pain and prevent further tissue injury and bleeding",
      "B": "Obtaining a complete set of vital signs and a 12-lead ECG",
      "C": "Starting two large-bore IV lines to prepare for fluid resuscitation",
      "D": "Decompressing the suspected tension pneumothorax on the right side of the chest"
    },
    "answer": "D",
    "explanation": "Absent breath sounds, distended neck veins and a rising heart rate indicate a tension pneumothorax, which kills faster than the fracture or any delay in fluids. Splinting is the lowest priority, a 12-lead does not address the threat to life, and IV access can be done en route once the chest is decompressed.",
    "id": 62
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "A 55-year-old woman has sudden shortness of breath after a long flight, clear lungs, heart rate 112 and oxygen saturation 91 percent. Which diagnosis must be considered even though anxiety seems plausible?",
    "options": {
      "A": "Pneumonia, because lung sounds are always abnormal in respiratory infection",
      "B": "Asthma exacerbation, because of the sudden onset of breathlessness",
      "C": "Pulmonary embolism, because of recent immobility, hypoxia and clear lungs",
      "D": "Congestive heart failure, because older women usually present with crackles"
    },
    "answer": "C",
    "explanation": "Recent long travel, hypoxia and clear lungs form a classic pattern for pulmonary embolism, which is a can't-miss diagnosis. Asthma would produce wheezing, pneumonia usually causes fever and focal lung findings, and heart failure typically produces crackles and a history of edema or orthopnea.",
    "id": 63
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "A crew is treating a 30-year-old man in cardiac arrest in a shockable rhythm at a private home. The scene is safe, with several rescuers available. What is the best decision about scene time?",
    "options": {
      "A": "Load immediately and perform compressions in the moving ambulance to save time",
      "B": "Stay and provide high-quality CPR and defibrillation on scene, transporting after return of circulation or per protocol",
      "C": "Wait for the fire department to arrive before beginning any compressions",
      "D": "Delay all treatment until the family signs a consent form for resuscitation"
    },
    "answer": "B",
    "explanation": "Moving a patient interrupts compressions and lowers the quality of CPR, so resuscitation is best performed where the patient is found. Compressions in a moving vehicle are less effective and less safe, waiting for another agency delays care, and implied consent covers a patient in arrest without any form.",
    "id": 64
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "A 72-year-old woman has facial droop, right arm weakness and slurred speech. Her glucose is 104 mg/dL and her family reports she was last seen normal 90 minutes ago. What is the best destination decision?",
    "options": {
      "A": "The nearest stroke-capable hospital, with a stroke alert called before arrival",
      "B": "A hospital with no CT scanner, because the family prefers its closer proximity to their home",
      "C": "Home, with instructions to return if symptoms last more than 24 hours",
      "D": "A burn center, because it has the largest number of specialists"
    },
    "answer": "A",
    "explanation": "A positive stroke screen within the treatment window calls for a facility that can image the brain and deliver thrombolysis, with early notification so the team is ready. A hospital lacking a scanner cannot diagnose or treat the stroke, waiting at home forfeits the window, and a burn center has no role in stroke care.",
    "id": 65
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "A 58-year-old man has chest pressure and 2 mm ST elevation in leads II, III and aVF. The nearest hospital has no catheterization lab, and the PCI center is 25 minutes away. What is the best action?",
    "options": {
      "A": "Wait on scene for the cardiologist to come and interpret the tracing",
      "B": "Transport to the nearest hospital for observation and a repeat ECG in one hour",
      "C": "Transport to the PCI-capable center and activate the cardiac catheterization team early",
      "D": "Treat as non-cardiac pain because the nearest hospital is only five minutes away by ground"
    },
    "answer": "C",
    "explanation": "With a confirmed STEMI and a PCI center within reach, early activation shortens first medical contact to device time, which is the goal of 90 minutes or less. Observation with a delayed repeat ECG wastes heart muscle, waiting on scene is unrealistic, and calling inferior ST elevation non-cardiac contradicts the tracing.",
    "id": 66
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "A paramedic has been treating a wheezing patient with repeated albuterol with no improvement, and the patient has a history of heart failure and swollen ankles. Which step best reflects good diagnostic judgment?",
    "options": {
      "A": "Continue the same treatment because the first impression of asthma was reasonable",
      "B": "Reconsider the impression, looking for pulmonary edema, and reassess lung sounds, work of breathing and vital signs",
      "C": "Stop treatment altogether and wait for the patient to improve on his own",
      "D": "Administer a higher dose of the same drug until wheezing resolves"
    },
    "answer": "B",
    "explanation": "When a patient fails to respond to the expected treatment and the history suggests another cause, the impression should be revised, and cardiac asthma from pulmonary edema fits the story. Continuing the same drug shows anchoring, withholding care is unsafe, and escalating the dose of an ineffective drug exposes the patient to side effects without benefit.",
    "id": 67
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "An alert 49-year-old man with capacity refuses transport after a fainting episode with an abnormal ECG. Which action is most important for the medic to take?",
    "options": {
      "A": "Leave immediately because a competent adult can refuse for any reason",
      "B": "Restrain the patient and transport him against his will for his own safety",
      "C": "Explain the risks in plain language, confirm his understanding, contact medical direction and document the refusal",
      "D": "Ask the family to sign a form on his behalf and depart"
    },
    "answer": "C",
    "explanation": "A competent patient may refuse, but the medic must inform, confirm understanding, involve medical direction when risk is high and document the process. Leaving without any discussion invites liability and harm, restraining a patient with capacity is unlawful, and family members cannot refuse on behalf of a competent adult.",
    "id": 68
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "A medic assesses an adult trauma patient with a systolic pressure of 84 mmHg, a respiratory rate of 32 and a Glasgow Coma Scale of 12 after a car crash. According to field triage guidance, which destination is most appropriate?",
    "options": {
      "A": "The closest facility of any type, because trauma centers are always too far away",
      "B": "A community clinic that offers walk-in appointments for minor injuries",
      "C": "A freestanding urgent care center that has an X-ray machine and a physician on site",
      "D": "The highest-level trauma center available within regional protocol and time limits"
    },
    "answer": "D",
    "explanation": "A systolic pressure below 90 mmHg, a respiratory rate above 29 and a Glasgow Coma Scale of 13 or less each meet physiologic criteria for a trauma center, and this patient meets all three. Treating the patient at the closest facility of any kind, a clinic or an urgent care ignores the need for surgery, blood products and critical care.",
    "id": 69
  },
  {
    "domain": "clinical_judgment",
    "chapter": 7,
    "question": "During a resuscitation, the team leader says \"give 1 mg epinephrine.\" A crew member nods and immediately gives the drug without speaking. Which communication practice was omitted?",
    "options": {
      "A": "Closed-loop communication, in which the order is repeated back and completion is confirmed",
      "B": "Scene size-up, in which hazards are identified and resources requested before beginning patient care",
      "C": "Triage tagging, in which the patient is given a color priority",
      "D": "Documentation of the time of the call, which must be completed first"
    },
    "answer": "A",
    "explanation": "Repeating the drug, dose and route back and then announcing when it is given prevents wrong-drug and double-dose errors. Scene size-up deals with hazards, triage tagging applies to mass casualty events, and documentation is completed after care rather than before an order.",
    "id": 70
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "An unresponsive adult man is lying supine with snoring respirations and no sign of trauma. Which structure most commonly causes this airway obstruction?",
    "options": {
      "A": "The epiglottis closing over the opening of the larynx",
      "B": "The tongue falling backward against the posterior pharynx",
      "C": "The vocal cords spasming shut during ordinary unresponsiveness",
      "D": "The cricoid cartilage collapsing under its own weight"
    },
    "answer": "B",
    "explanation": "Loss of muscle tone allows the tongue to fall against the back of the throat, which is why a head tilt and chin lift usually opens the airway. The epiglottis can obstruct in some cases but is much less common, laryngospasm is a reflex closure that occurs with irritation and not with simple unresponsiveness, and the cricoid ring is a rigid structure that does not collapse.",
    "id": 71
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "A 70-kg adult is breathing at 12 per minute with a tidal volume of 500 mL, and the dead space is 150 mL. What is the alveolar ventilation?",
    "options": {
      "A": "About 7,800 mL per minute of air reaching the alveoli for gas exchange",
      "B": "About 6,000 mL per minute of air reaching the alveoli for gas exchange",
      "C": "About 1,800 mL per minute of air reaching the alveoli for gas exchange",
      "D": "About 4,200 mL per minute of air reaching the alveoli for gas exchange"
    },
    "answer": "D",
    "explanation": "Alveolar ventilation is the tidal volume minus the dead space, multiplied by the rate, so 350 mL times 12 equals 4,200 mL per minute. The figure of 6,000 mL is the minute ventilation, which does not subtract the dead space, 1,800 mL is the product of dead space and rate, and 7,800 mL results from adding instead of subtracting.",
    "id": 72
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "A 3-year-old child is placed supine on a rigid board and begins to have noisy breathing and a weak cry. Which anatomical feature most likely explains the worsening airway obstruction?",
    "options": {
      "A": "A relatively prominent occiput that flexes the neck forward on a flat surface",
      "B": "An extra tracheal ring that permanently narrows the airway in all young children",
      "C": "A smaller tongue that falls back less easily than an adult's",
      "D": "A larynx located lower in the neck than in adults"
    },
    "answer": "A",
    "explanation": "A young child's large head pushes the neck into flexion on a flat surface, and a folded towel under the shoulders restores a neutral sniffing position. Children do not have an extra tracheal ring, their tongue is proportionally larger and not smaller, and their larynx sits higher and more anterior and not lower.",
    "id": 73
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "A medic is monitoring a 66-year-old man with hemoglobin of 6 g/dL from gastrointestinal bleeding. His pulse oximeter reads 99 percent. Which statement best explains why he may still be hypoxic at the tissue level?",
    "options": {
      "A": "The oximeter always overestimates saturation in older adults",
      "B": "Oxygen is not carried by hemoglobin but dissolved in plasma",
      "C": "Oxygen content depends on the hemoglobin concentration as well as saturation, so too little hemoglobin limits delivery",
      "D": "A reading of 99 percent proves that tissue oxygen delivery is adequate"
    },
    "answer": "C",
    "explanation": "Saturation measures the percentage of available hemoglobin carrying oxygen, and a severely anemic patient can be fully saturated yet carry little oxygen in total. Most oxygen is carried on hemoglobin, not dissolved in plasma, the oximeter does not systematically overestimate in older adults, and a normal reading never proves adequate delivery.",
    "id": 74
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "A patient with pulmonary edema has fluid-filled alveoli and low oxygen saturation despite breathing 100 percent oxygen. Which mechanism best explains the poor response?",
    "options": {
      "A": "Dead space ventilation, because the alveoli are ventilated normally but not perfused",
      "B": "Anemic hypoxia, because the hemoglobin level is low",
      "C": "Carbon monoxide binding to hemoglobin with increased affinity",
      "D": "Intrapulmonary shunt, because blood passes alveoli that cannot be ventilated"
    },
    "answer": "D",
    "explanation": "Blood flowing past fluid-filled alveoli never contacts gas, so extra oxygen cannot help and positive pressure is needed to reopen the alveoli. Dead space describes the reverse situation of air without blood flow, anemia concerns hemoglobin quantity, and carbon monoxide poisoning has no role in this presentation.",
    "id": 75
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "A COPD patient with a history of carbon dioxide retention is found tripoding with a saturation of 84 percent on room air. What is the most appropriate oxygen approach?",
    "options": {
      "A": "Withhold oxygen entirely to avoid suppressing the respiratory drive",
      "B": "Titrate oxygen with a Venturi mask or low-flow cannula toward a saturation of 88 to 92 percent",
      "C": "Give oxygen only after the patient has stopped breathing",
      "D": "Give 100 percent oxygen by non-rebreather regardless of the saturation target"
    },
    "answer": "B",
    "explanation": "A hypoxic patient needs oxygen, and for those at risk of hypercapnia the dose is titrated to a lower target of 88 to 92 percent. Withholding oxygen leaves the patient in danger of hypoxic injury, waiting until breathing stops is unsafe, and unmonitored high-concentration oxygen can worsen carbon dioxide retention.",
    "id": 76
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "A medic must calculate how long an E cylinder will last. The gauge reads 1,200 psi and the flow is set at 10 liters per minute. The E cylinder constant is 0.28 and the safe residual is 200 psi. What is the approximate duration?",
    "options": {
      "A": "About 34 minutes of flow before the cylinder reaches its safe residual",
      "B": "About 50 minutes of flow before the cylinder reaches its safe residual",
      "C": "About 28 minutes of flow before the cylinder reaches its safe residual",
      "D": "About 63 minutes of flow before the cylinder reaches its safe residual"
    },
    "answer": "C",
    "explanation": "The calculation is (1,200 minus 200) times 0.28, which gives 280 liters, divided by 10 liters per minute, for 28 minutes. Fifty minutes is the answer for a full cylinder at 2,000 psi, 34 minutes comes from forgetting to subtract the safe residual, and 63 minutes is not supported by this arithmetic at all.",
    "id": 77
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "A 5-year-old child with croup has a barking cough and stridor. Compared with an adult, why can a small amount of swelling cause such severe obstruction?",
    "options": {
      "A": "The child's trachea is much shorter, so airway swelling reaches the lungs much faster than in adults",
      "B": "The narrowest point is the cricoid ring, and resistance rises steeply as the radius falls",
      "C": "The child's vocal cords are larger and swell more than an adult's",
      "D": "Children produce more mucus, which always plugs the lower bronchi"
    },
    "answer": "B",
    "explanation": "The resistance of a tube varies with the fourth power of its radius, and the small child's airway is narrow at the cricoid, so a millimeter of swelling has a large effect. Trachea length does not explain the problem, the vocal cords are not larger in children, and mucus plugging in the lower bronchi is a feature of bronchiolitis and not croup.",
    "id": 78
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "Which finding best distinguishes impending respiratory failure from improvement in a child with severe asthma?",
    "options": {
      "A": "A falling respiratory rate with drowsiness and a quiet chest",
      "B": "A faster respiratory rate with louder wheezing and vigorous coughing",
      "C": "A normal color with the ability to speak full sentences",
      "D": "An increase in the oxygen saturation after bronchodilator treatment"
    },
    "answer": "A",
    "explanation": "A slowing rate with a quiet chest and a depressed mental status signals exhaustion and minimal air movement, which is a pre-arrest sign. Louder wheezing with vigorous cough indicates air is still moving, full sentences and normal color are reassuring, and a rising saturation after treatment shows improvement.",
    "id": 79
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 8,
    "question": "A patient is receiving oxygen through a non-rebreather mask, but the reservoir bag collapses completely with each inspiration. What is the most appropriate action?",
    "options": {
      "A": "Decrease the flow rate to avoid wasting oxygen",
      "B": "Replace the mask with a nasal cannula at 2 liters per minute to conserve the oxygen supply",
      "C": "Increase the flow rate toward 15 liters per minute so the bag remains inflated",
      "D": "Remove the one-way valve flaps to let in more room air"
    },
    "answer": "C",
    "explanation": "A collapsing reservoir means the supply is less than the patient's inspiratory demand, so raising the flow keeps the bag filled and the concentration high. Lowering the flow worsens the problem, a nasal cannula at 2 liters cannot match the needs of a hypoxic patient, and removing the valve flaps defeats the design and dilutes the oxygen.",
    "id": 80
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "A paramedic measures an oropharyngeal airway for an unresponsive adult. Which measurement is correct, and which patient characteristic must be present before insertion?",
    "options": {
      "A": "From the nostril to the earlobe, and a patient who is conscious and actively gagging",
      "B": "From the corner of the mouth to the earlobe, and the absence of a gag reflex",
      "C": "From the chin to the sternal notch, and the presence of a clenched jaw",
      "D": "From the nose tip to the chin, and the presence of an intact cough"
    },
    "answer": "B",
    "explanation": "An oropharyngeal airway is sized from the corner of the mouth to the earlobe or angle of the jaw, and it is used only when the gag reflex is absent. The nostril-to-earlobe measurement belongs to the nasal airway, which a gagging patient tolerates, and the other measurements have no role in sizing either adjunct.",
    "id": 81
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "A 9-month-old infant is in respiratory failure with a heart rate of 70 and a pulse that is weak. The medic is ventilating with a bag-valve mask. What ventilation rate is appropriate when the infant has a pulse?",
    "options": {
      "A": "One breath every 6 seconds, which is about 10 breaths per minute",
      "B": "One breath every 10 seconds, which is about 6 breaths per minute",
      "C": "One breath every 2 to 3 seconds, which is about 20 to 30 breaths per minute",
      "D": "One breath every second, which is about 60 breaths per minute for any age patient"
    },
    "answer": "C",
    "explanation": "A child or infant with a pulse who needs ventilatory support receives a breath every 2 to 3 seconds. The rate of 10 per minute applies to adults, 6 per minute is too slow for any age, and a rate of 60 per minute would cause hyperinflation, gastric distention and reduced blood return to the heart.",
    "id": 82
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "A paramedic intubates a 45-year-old woman in cardiac arrest. Auscultation reveals equal breath sounds, but the capnography waveform is absent. What is the best next action?",
    "options": {
      "A": "Assume the tube is correct because breath sounds are present",
      "B": "Increase the oxygen flow to the maximum and continue",
      "C": "Remove the tube immediately if there is no waveform after several breaths, and ventilate with a bag-valve mask",
      "D": "Wait for the patient to return to circulation before checking"
    },
    "answer": "C",
    "explanation": "A tube that produces no waveform after several ventilations is presumed to be in the esophagus until proven otherwise, and it is removed while oxygenation continues by another route. Breath sounds alone are unreliable and can be transmitted from the stomach, more oxygen does not fix a misplaced tube, and waiting is dangerous.",
    "id": 83
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "A 30-year-old man with massive burns from a fire 3 days ago needs intubation. Which drug is contraindicated as the paralytic and why?",
    "options": {
      "A": "Rocuronium, because it frequently produces serious cardiac rhythm disturbances in burned patients",
      "B": "Ketamine, because it increases airway secretions to a dangerous degree in burned patients",
      "C": "Etomidate, because it produces profound muscle rigidity in burned patients",
      "D": "Succinylcholine, because it can cause a dangerous rise in potassium"
    },
    "answer": "D",
    "explanation": "Major burns older than about a day cause an upregulation of acetylcholine receptors, and succinylcholine can then release enough potassium to cause cardiac arrest. Rocuronium is the usual alternative, ketamine and etomidate are induction agents and not paralytics, and neither is the drug linked to this hazard.",
    "id": 84
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "A 24-year-old woman with asthma on a ventilator has a rising peak pressure and air that appears to be trapped, with an ETCO2 of 60 mmHg. Which adjustment is most appropriate?",
    "options": {
      "A": "Increase the respiratory rate to 24 breaths per minute",
      "B": "Decrease the respiratory rate and lengthen the expiratory time",
      "C": "Increase the tidal volume to 12 mL per kilogram",
      "D": "Add more positive end-expiratory pressure to the ventilator circuit"
    },
    "answer": "B",
    "explanation": "Air trapping in an asthmatic occurs when the next breath is delivered before the previous one has been exhaled, so a slower rate and a longer expiratory time allow the lungs to empty. A faster rate worsens the trapping, a larger tidal volume increases pressure, and extra pressure at the end of expiration adds to the retained air.",
    "id": 85
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "A 68-year-old man in acute pulmonary edema is alert, with a saturation of 84 percent, a rate of 34 and a pressure of 168/96. Which treatment is the most appropriate airway intervention?",
    "options": {
      "A": "Immediate rapid sequence intubation without a trial of other therapy",
      "B": "An oropharyngeal airway and manual ventilation with a bag-valve mask",
      "C": "Observation alone with a nasal cannula at 2 liters per minute",
      "D": "CPAP at 5 to 10 cm of water with medications for the edema"
    },
    "answer": "D",
    "explanation": "An awake, cooperative patient with cardiogenic pulmonary edema and adequate blood pressure often improves quickly with CPAP, avoiding intubation. Intubation without trying CPAP exposes the patient to avoidable risk, an oropharyngeal airway is for patients who are unresponsive, and a low-flow cannula cannot treat this degree of hypoxia.",
    "id": 86
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "After three failed intubation attempts, a patient's saturation is 78 percent. The bag-valve mask with an adjunct and a supraglottic airway have both failed to oxygenate. What is the next action?",
    "options": {
      "A": "Perform a surgical cricothyrotomy through the cricothyroid membrane",
      "B": "Attempt a fourth intubation with a different blade and a smaller tube size",
      "C": "Wait until the patient develops bradycardia before intervening",
      "D": "Give a second dose of the paralytic and continue"
    },
    "answer": "A",
    "explanation": "A patient who cannot be intubated or oxygenated by any other route requires a surgical airway immediately. Further laryngoscopy repeats the same failing plan, waiting for bradycardia invites cardiac arrest, and more paralytic does not improve the ability to oxygenate and may prolong apnea.",
    "id": 87
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "Which clinical sign most reliably confirms that an endotracheal tube is in the trachea in a patient with a perfusing rhythm?",
    "options": {
      "A": "Absent sounds over the epigastrium after the first breath",
      "B": "Condensation visible inside the tube during each exhalation phase",
      "C": "A sustained waveform on continuous capnography with a measurable ETCO2",
      "D": "A rising oxygen saturation within 10 seconds of tube placement and good chest rise"
    },
    "answer": "C",
    "explanation": "Continuous waveform capnography is the most reliable method and is the standard of care for confirming and monitoring tube placement. Condensation, epigastric sounds and a saturation change are supportive but can be misleading and may be delayed, so none replaces the waveform.",
    "id": 88
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "A 6-year-old child is choking and cannot cough or speak. The child is conscious and standing. What is the correct intervention?",
    "options": {
      "A": "Abdominal thrusts until the object is expelled or the child becomes unresponsive",
      "B": "Five back blows followed by five chest thrusts",
      "C": "A blind finger sweep of the mouth to find the object",
      "D": "Positioning the child supine and giving two rescue breaths immediately before any other step"
    },
    "answer": "A",
    "explanation": "A conscious child older than 1 year with a severe obstruction receives abdominal thrusts. The back blow and chest thrust sequence applies to infants, a blind finger sweep can push the object deeper, and rescue breaths are delivered only once the patient is unresponsive and the airway has been checked.",
    "id": 89
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 9,
    "question": "A paramedic starts CPAP on a 72-year-old patient with COPD. Twenty minutes later the patient becomes drowsy, the respiratory rate drops to 8 and the ETCO2 climbs to 78 mmHg. What is the best response?",
    "options": {
      "A": "Increase the CPAP pressure to the maximum setting and continue observing the patient closely for several minutes",
      "B": "Stop CPAP and assist ventilations with a bag-valve mask, preparing for advanced airway management",
      "C": "Remove the oxygen and simply observe for any improvement",
      "D": "Place the patient prone to try to improve oxygenation"
    },
    "answer": "B",
    "explanation": "A falling mental status with slow breathing and a high ETCO2 shows ventilatory failure, and CPAP cannot support a patient who is not breathing adequately on their own. Increasing the pressure does not provide ventilation, withdrawing oxygen would worsen the hypoxia, and the prone position is unsafe in a drowsy, unprotected airway.",
    "id": 90
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 34-year-old man with severe asthma is exhausted, drowsy and has a respiratory rate of 10. His chest is silent on auscultation, and his saturation is 84 percent. What does the silent chest most likely indicate?",
    "options": {
      "A": "That the attack has resolved and he is now sleeping comfortably",
      "B": "That a pneumothorax has developed on the left side of the chest",
      "C": "That the wheeze has been replaced by a rhonchus from mucus",
      "D": "That air movement is so poor that no wheeze can be produced"
    },
    "answer": "D",
    "explanation": "A silent chest in a severe asthmatic reflects minimal air movement and impending respiratory failure, which calls for immediate ventilatory support and drugs such as magnesium and epinephrine. Resolution would bring easier breathing and a better saturation, a pneumothorax would produce one-sided findings, and rhonchi are audible sounds from secretions.",
    "id": 91
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 6-year-old child weighing 20 kg has a moderate asthma attack. Which regimen is the most appropriate first treatment?",
    "options": {
      "A": "Nebulized albuterol 2.5 mg with ipratropium, plus oxygen",
      "B": "Intravenous furosemide 20 mg to reduce lung fluid",
      "C": "Sublingual nitroglycerin 0.4 mg every five minutes until the wheezing stops",
      "D": "Intramuscular morphine 4 mg for the sensation of breathlessness"
    },
    "answer": "A",
    "explanation": "A nebulized beta agonist with an anticholinergic and oxygen is the standard first treatment for moderate asthma in a child. Furosemide treats volume overload and is not an asthma drug, nitroglycerin is not appropriate for a child with asthma, and morphine suppresses breathing and could be dangerous.",
    "id": 92
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 69-year-old man has acute pulmonary edema, a pressure of 176/98, a saturation of 83 percent and bilateral crackles. He is alert and cooperative. Which combination of treatments is most appropriate?",
    "options": {
      "A": "Oxygen by nasal cannula and a 500 mL bolus of normal saline",
      "B": "High-dose albuterol and an immediate sedative for anxiety",
      "C": "CPAP with sublingual nitroglycerin, if no contraindications are present",
      "D": "Immediate intubation without any trial of noninvasive therapy first, to secure the airway"
    },
    "answer": "C",
    "explanation": "CPAP and nitroglycerin reduce preload and push fluid out of the alveoli and often avoid intubation in an alert patient with a high pressure. A saline bolus would add fluid to flooded lungs, albuterol and a sedative do not treat the cause and the sedative may depress breathing, and skipping noninvasive therapy exposes the patient to unnecessary risk.",
    "id": 93
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 28-year-old man had a motor vehicle crash and now has severe respiratory distress, absent breath sounds on the right, distended neck veins and a pressure of 76/50. What is the best immediate treatment?",
    "options": {
      "A": "Oxygen by non-rebreather and a rapid trip to the hospital without other treatment",
      "B": "Needle decompression of the right chest with a large catheter over the rib",
      "C": "A fluid bolus of 2 liters, followed by repeat assessment of breath sounds",
      "D": "Chest compressions because the patient is in impending cardiac arrest"
    },
    "answer": "B",
    "explanation": "The picture is a tension pneumothorax, and the treatment is immediate decompression, performed over the top of the rib with a catheter of adequate length. Oxygen alone will not release the pressure, fluid will not fix obstructed venous return, and compressions are for pulseless patients, not for this treatable cause.",
    "id": 94
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 2-year-old child has a barking cough and inspiratory stridor at rest that began overnight. The child is calm in a parent's lap with a saturation of 95 percent. Which action is most appropriate?",
    "options": {
      "A": "Examine the throat with a tongue depressor to look for swelling",
      "B": "Lay the child flat and begin suction of the nose and mouth",
      "C": "Administer a nebulized albuterol treatment followed by oral antibiotics",
      "D": "Keep the child calm and give nebulized epinephrine for stridor at rest"
    },
    "answer": "D",
    "explanation": "Croup with stridor at rest is treated with calm handling, nebulized epinephrine and a dose of steroid. Examining the throat or laying the child flat risks provoking complete obstruction, and albuterol and antibiotics have no role in a viral swelling below the vocal cords.",
    "id": 95
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 5-year-old child has a high fever, drooling and a muffled voice, and is sitting rigidly upright with the neck extended. Which finding or approach is most consistent with this presentation?",
    "options": {
      "A": "Examining the pharynx with a depressor to confirm the diagnosis",
      "B": "Asthma, so give nebulized albuterol and ipratropium immediately and start an IV line",
      "C": "Epiglottitis, so keep the child calm and upright and prepare for a difficult airway",
      "D": "Bronchiolitis, so suction the nose and give a nebulized steroid"
    },
    "answer": "C",
    "explanation": "Fever, drooling, a muffled voice and a tripod posture are the classic findings of epiglottitis, and agitation or examination of the throat could precipitate complete obstruction. Asthma presents with wheezing and not drooling, and bronchiolitis affects infants younger than 2 years and does not cause this picture.",
    "id": 96
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 55-year-old woman is stung by a wasp and develops hives, lip swelling, a hoarse voice and wheezing, with a pressure of 82/50. What is the first-line treatment?",
    "options": {
      "A": "Diphenhydramine 50 mg IV, followed by a steroid and an H2 blocker, before any epinephrine",
      "B": "Intramuscular epinephrine injected into the lateral thigh immediately",
      "C": "Nebulized albuterol and a 1 liter saline bolus",
      "D": "Oxygen by mask and observation for ten minutes"
    },
    "answer": "B",
    "explanation": "Epinephrine given intramuscularly is the first and most important treatment of anaphylaxis because it reverses airway swelling, bronchospasm and hypotension. The antihistamine and steroid are secondary and slower, albuterol and fluids are adjuncts, and observation alone delays life-saving therapy.",
    "id": 97
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 72-year-old woman with COPD is tripoding with wheezing and a saturation of 86 percent. She has a history of retaining carbon dioxide. Which approach is best?",
    "options": {
      "A": "Titrated oxygen to 88 to 92 percent, with albuterol and ipratropium and consideration of CPAP",
      "B": "No oxygen at all, because any oxygen will suppress her hypoxic drive and stop her from breathing",
      "C": "High-flow oxygen to 100 percent, with no monitoring of mental status",
      "D": "Intramuscular epinephrine as the first-line drug for COPD"
    },
    "answer": "A",
    "explanation": "A COPD exacerbation is treated with a bronchodilator combination, controlled oxygen, close monitoring of mental status and CPAP when needed. Withholding oxygen from a hypoxic patient is harmful, unmonitored high-concentration oxygen risks worsening carbon dioxide retention, and epinephrine is not first-line for COPD.",
    "id": 98
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A 40-year-old woman, 10 days after a knee operation, develops sudden shortness of breath and sharp right chest pain. Her lungs are clear, the heart rate is 118 and the saturation is 89 percent. What is the most likely cause?",
    "options": {
      "A": "Asthma, which should be treated with repeated albuterol treatments",
      "B": "Cardiogenic pulmonary edema, which should be treated with nitroglycerin and early CPAP therapy",
      "C": "Pulmonary embolism, which should be treated with oxygen, monitoring and rapid transport",
      "D": "Pneumonia, which should be treated with antibiotics on the scene"
    },
    "answer": "C",
    "explanation": "Recent surgery, sudden pleuritic pain, clear lungs, tachycardia and hypoxia are the classic pattern of pulmonary embolism, and care is supportive with rapid transport. Pulmonary edema would show crackles and a high pressure, asthma would produce wheezing, and pneumonia would bring fever, cough and focal chest findings.",
    "id": 99
  },
  {
    "domain": "airway_respiration_ventilation",
    "chapter": 10,
    "question": "A paramedic needle-decompresses a tension pneumothorax in the fourth intercostal space at the anterior axillary line. The patient improves, then worsens again 10 minutes later. What is the most likely explanation?",
    "options": {
      "A": "The catheter has kinked or clotted, or the tension has recurred, so reassess and repeat the decompression",
      "B": "The lung has fully re-expanded, so no further treatment is needed",
      "C": "The patient has developed cardiac tamponade, which always follows decompression",
      "D": "The decompression was unnecessary because the diagnosis was wrong"
    },
    "answer": "A",
    "explanation": "A catheter can become blocked or dislodged and air can reaccumulate, so a patient who worsens after initial improvement needs reassessment and a repeat or a second decompression. Full lung re-expansion would not cause a decline, tamponade does not routinely follow decompression, and the initial improvement supports the diagnosis.",
    "id": 100
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A 58-year-old man with chest tightness has a regular rhythm on the monitor. The R waves are exactly 4 large boxes apart, each QRS is narrow and each follows a P wave. What is the heart rate?",
    "options": {
      "A": "About 60 beats per minute, the rate seen with 5 large boxes between R waves",
      "B": "About 100 beats per minute, the rate seen with 3 large boxes between R waves",
      "C": "About 75 beats per minute, the rate found by dividing 300 by the box count",
      "D": "About 150 beats per minute, the rate seen with 2 large boxes between R waves"
    },
    "answer": "C",
    "explanation": "Dividing 300 by 4 large boxes gives 75 beats per minute, which is the keyed answer. A rate of 60 would need 5 large boxes between R waves, a rate of 100 would need 3 large boxes, and a rate of 150 would need only 2 large boxes, so each of those matches a different spacing.",
    "id": 101
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A paramedic prints a 6-second strip on a 66-year-old woman and counts 9 QRS complexes with uneven spacing and no discernible P waves. Which method gives the best estimate of her rate?",
    "options": {
      "A": "Multiply the 9 complexes by 10 to estimate about 90 per minute overall",
      "B": "Divide 300 by the number of large boxes between two adjacent R waves on the strip",
      "C": "Divide 1500 by the small boxes between the two nearest R waves",
      "D": "Count only the P waves and multiply the total by 10"
    },
    "answer": "A",
    "explanation": "For an irregular rhythm the 6-second count times 10 averages many beats and gives an estimate near 90. Dividing 300 by the large boxes between two R waves works only when the rhythm is regular, and the small-box method has the same limit. Counting P waves cannot work here because no P waves are visible.",
    "id": 102
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A paramedic is placing the chest electrodes for a 12-lead on a 52-year-old man with chest pressure. Where does lead V4 belong?",
    "options": {
      "A": "Fourth intercostal space at the right sternal border, beside the breastbone",
      "B": "Midaxillary line at the same horizontal level as the V4 and V5 positions",
      "C": "Fourth intercostal space at the left sternal border, opposite the V1 position",
      "D": "Fifth intercostal space at the midclavicular line, below the left nipple area"
    },
    "answer": "D",
    "explanation": "V4 sits in the fifth intercostal space at the midclavicular line, which is the keyed location. The fourth intercostal space at the right sternal border is the site for V1, the left sternal border at the same level is the site for V2, and the midaxillary position at the V4 level is the site for V6.",
    "id": 103
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A 12-lead shows a QRS that is mostly upright in lead I and mostly negative in lead aVF in a 63-year-old man with no symptoms. How is the axis best described?",
    "options": {
      "A": "Normal axis, with the overall electrical flow directed toward the lower left chest",
      "B": "Left axis deviation, with the overall electrical flow directed toward the upper left",
      "C": "Right axis deviation, with the overall electrical flow directed toward the lower right",
      "D": "Extreme axis deviation, with the overall electrical flow directed toward the upper right"
    },
    "answer": "B",
    "explanation": "A positive lead I and negative aVF place the flow toward the upper left, which is left axis deviation. A normal axis would show both leads positive. Right axis deviation shows a negative lead I with a positive aVF, and an extreme axis shows both leads negative.",
    "id": 104
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A healthy 16-year-old girl at a school event has a regular rhythm with a normal P wave and PR interval before each QRS, but her rate speeds as she inhales and slows as she exhales. What is the best action?",
    "options": {
      "A": "Observe and treat nothing because this is normal sinus arrhythmia",
      "B": "Give atropine 1 mg IV because the interval between beats varies",
      "C": "Perform synchronized cardioversion because the rhythm is irregular",
      "D": "Start adenosine 6 mg rapid IV push because the rate changes"
    },
    "answer": "A",
    "explanation": "A rate that varies with breathing in a healthy young person is sinus arrhythmia, a normal finding that needs observation only. Atropine is for symptomatic bradycardia, cardioversion is for unstable tachyarrhythmias, and adenosine is for a regular narrow-complex supraventricular tachycardia, so none applies to a normal variant.",
    "id": 105
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A 71-year-old man with a tremor from Parkinson disease has a fuzzy, jagged baseline on the monitor, but his pulse is a steady 76 and he is alert. What is the best next step?",
    "options": {
      "A": "Charge the defibrillator at once and deliver an unsynchronized shock for presumed fibrillation",
      "B": "Give amiodarone 300 mg IV push for the presumed lethal irregular rhythm now",
      "C": "Start chest compressions immediately because the monitor shows no clear complexes at all",
      "D": "Treat the patient, steady the limbs, check electrodes and repeat the tracing"
    },
    "answer": "D",
    "explanation": "The man has a pulse and is alert, so the jagged line is muscle tremor artifact, and the correct step is to improve the signal and repeat the tracing. Shocking, giving amiodarone or starting compressions would treat a monitor picture in a patient who has a normal pulse and no emergency.",
    "id": 106
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "An 80-year-old woman with a pacemaker is dizzy and pale with a pulse of 34 and blood pressure 78 over 46. The strip shows regular pacing spikes at 70 per minute with no QRS after most spikes. What does this indicate?",
    "options": {
      "A": "Normal paced rhythm with good capture from the generator",
      "B": "Failure to sense because spikes fall inside her own QRS",
      "C": "Failure to capture because spikes are not followed by depolarization",
      "D": "Failure to pace because the generator has stopped firing entirely and no spikes appear"
    },
    "answer": "C",
    "explanation": "Spikes that are not followed by a QRS mean the pacemaker is firing but the heart is not responding, which is failure to capture. Good capture would show a wide QRS after each spike. Failure to sense shows spikes timed poorly against the patient's own beats, and failure to pace shows no spikes where one is due.",
    "id": 107
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A paramedic measures the PR interval on a lead II strip of a 59-year-old man and finds it to be 6 small boxes, constant on every beat. What does this finding represent?",
    "options": {
      "A": "Normal conduction because the measured interval is shorter than 0.12 seconds in length",
      "B": "Delayed AV node conduction, with a PR interval of 0.24 seconds",
      "C": "Wide ventricular conduction because the measured interval exceeds 0.12 seconds in length",
      "D": "A junctional rhythm because the impulse bypasses the sinoatrial node completely here"
    },
    "answer": "B",
    "explanation": "Six small boxes at 0.04 seconds each equals 0.24 seconds, above the normal upper limit of 0.20, which means the AV node is delaying the signal. The interval is not shorter than 0.12, the width of the QRS is a different measurement, and a junctional rhythm usually has an absent or short PR.",
    "id": 108
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A 67-year-old man has a regular rhythm at 48 beats per minute with a narrow QRS after the sinoatrial node fails. Which site is most likely acting as the pacemaker?",
    "options": {
      "A": "The sinoatrial node at its usual rate of 60 to 100",
      "B": "The Purkinje fibers at their usual escape rate of 20 to 40 beats per minute",
      "C": "The right bundle branch at its usual rate of 100",
      "D": "The atrioventricular junction at its usual rate of 40 to 60"
    },
    "answer": "D",
    "explanation": "A narrow regular rhythm at 48 fits the AV junction, which fires at 40 to 60. The sinoatrial node has failed in this scenario, and the Purkinje fibers escape at 20 to 40 with a wide QRS. The bundle branches are not pacemaker sites with a rate of 100.",
    "id": 109
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 11,
    "question": "A paramedic reads a lead II strip on a calm 6-year-old child with a regular rate of 110, an upright P wave before each QRS and a narrow QRS. What is the best interpretation?",
    "options": {
      "A": "Normal sinus rhythm for her age, so observe and give no treatment",
      "B": "Sinus tachycardia for her age, which requires a fluid bolus and adenosine now",
      "C": "Supraventricular tachycardia for her age, which requires synchronized cardioversion at once",
      "D": "Junctional tachycardia for her age, which requires amiodarone infusion and transcutaneous pacing"
    },
    "answer": "A",
    "explanation": "A school-age child's normal heart rate runs from about 75 to 118, so 110 with normal P waves and a narrow QRS is normal sinus rhythm. Adenosine and cardioversion are for supraventricular tachycardia at rates near 180 or higher, and amiodarone and pacing do not fit a rhythm with normal P waves.",
    "id": 110
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "A 72-year-old woman is confused and diaphoretic with a pulse of 38 and a blood pressure of 76 over 40. The monitor shows a regular narrow-complex bradycardia with a P wave before each QRS. Which medication is first-line?",
    "options": {
      "A": "Dopamine infusion at 20 micrograms per kilogram per minute started immediately",
      "B": "Atropine 1 mg IV, repeated every 3 to 5 minutes",
      "C": "Amiodarone 150 mg IV infused slowly over 10 minutes at once",
      "D": "Adenosine 6 mg rapid IV push followed immediately by a saline flush"
    },
    "answer": "B",
    "explanation": "Atropine 1 mg is first-line for symptomatic bradycardia with an AV node level rhythm, and it can be repeated to a total of 3 mg. A dopamine infusion is second line after atropine fails, amiodarone treats ventricular tachyarrhythmias, and adenosine treats regular narrow-complex tachycardia, so neither fits a slow rhythm.",
    "id": 111
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "A 45-year-old man has palpitations with a regular narrow rhythm at 190, no visible P waves, blood pressure 128 over 80 and normal mental status. The modified Valsalva fails. What is the next treatment?",
    "options": {
      "A": "Synchronized cardioversion at 200 joules after sedation with midazolam right now",
      "B": "Diltiazem 0.25 mg/kg IV pushed as rapidly as the syringe allows",
      "C": "Amiodarone 300 mg IV bolus followed by a second repeat dose",
      "D": "Adenosine 6 mg rapid IV push, then a saline flush"
    },
    "answer": "D",
    "explanation": "A stable regular narrow tachycardia that fails vagal maneuvers is treated with adenosine 6 mg by rapid push and a flush. Cardioversion is reserved for instability, diltiazem is a later option if adenosine fails, and a 300 mg amiodarone bolus is a cardiac arrest dose that would be excessive for a stable patient.",
    "id": 112
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "A 70-year-old woman has an irregularly irregular narrow rhythm at 164 with no P waves, a blood pressure of 72 over 40, chest pressure and pulmonary crackles. Which treatment is indicated?",
    "options": {
      "A": "Synchronized cardioversion at 120 to 200 joules using a biphasic defibrillator",
      "B": "Adenosine 6 mg rapid IV push followed by a 12 mg dose",
      "C": "Unsynchronized defibrillation at 360 joules monophasic with pads placed anteriorly and posteriorly",
      "D": "Atropine 1 mg IV push repeated every 3 to 5 minutes"
    },
    "answer": "A",
    "explanation": "This is unstable atrial fibrillation with rapid response, which calls for synchronized cardioversion at 120 to 200 joules biphasic. Adenosine does not convert atrial fibrillation, an unsynchronized shock risks fibrillation in a patient with a pulse, and atropine raises the rate and is for bradycardia.",
    "id": 113
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "A 63-year-old man is dizzy. His strip shows a PR interval that lengthens with each beat until a P wave is not followed by a QRS, then the cycle repeats. Blood pressure is 130 over 82. What is the best management?",
    "options": {
      "A": "Begin transcutaneous pacing at once and give atropine 1 mg IV",
      "B": "Defibrillate immediately at the manufacturer's recommended energy setting for adults",
      "C": "Recognize type I second-degree block and treat only if symptoms develop",
      "D": "Give adenosine 6 mg followed by a rapid saline flush now"
    },
    "answer": "C",
    "explanation": "Progressive PR lengthening with a dropped beat is second-degree type I block, which is usually benign and treated only if the patient becomes symptomatic. Pacing and atropine are for unstable bradycardia, defibrillation is for pulseless ventricular rhythms, and adenosine would further depress AV conduction.",
    "id": 114
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "An 84-year-old man faints. His strip shows regular P waves at 80 and regular wide QRS complexes at 30 that have no relationship to the P waves. Blood pressure is 70 over 38. What is the priority?",
    "options": {
      "A": "Atropine 1 mg IV push repeated until the rate rises above 60",
      "B": "Synchronized cardioversion at 100 joules for the slow wide-complex rhythm",
      "C": "Transcutaneous pacing with analgesia for complete block with a wide QRS",
      "D": "Lidocaine 1 mg/kg IV push to suppress the ventricular escape beats"
    },
    "answer": "C",
    "explanation": "Independent P waves and QRS complexes with a slow wide escape rhythm describe third-degree block, and an unstable patient needs pacing. Atropine is often ineffective in a block below the node, cardioversion is for tachycardias, and lidocaine could suppress the escape rhythm that keeps him alive.",
    "id": 115
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "A 38-year-old woman taking a QT-prolonging medication has a twisting polymorphic wide-complex tachycardia at 220, with a pulse, blood pressure 108 over 66 and normal mentation. What is the best drug?",
    "options": {
      "A": "Magnesium sulfate 1 to 2 grams IV over 5 to 20 minutes",
      "B": "Procainamide infusion at 20 mg per minute until the rhythm resolves completely",
      "C": "Amiodarone 150 mg IV over 10 minutes with a repeat dose later",
      "D": "Adenosine 12 mg rapid IV push through the antecubital vein quickly"
    },
    "answer": "A",
    "explanation": "Torsades de pointes with a pulse and stable pressure is treated with magnesium sulfate 1 to 2 grams, and the QT-prolonging drug is stopped. Procainamide and amiodarone both lengthen the QT interval and can worsen torsades, and adenosine does not treat a polymorphic ventricular rhythm.",
    "id": 116
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "A 59-year-old man with a previous infarct has a regular wide-complex tachycardia at 168 with a QRS of 0.16 seconds, blood pressure 118 over 74 and no symptoms of shock. What is appropriate?",
    "options": {
      "A": "Adenosine 6 mg rapid IV push because the rhythm is probably supraventricular",
      "B": "Atropine 1 mg IV push to raise his blood pressure and rate",
      "C": "Unsynchronized defibrillation at the maximum energy available on the monitor now",
      "D": "Amiodarone 150 mg IV over 10 minutes, treating it as ventricular tachycardia"
    },
    "answer": "D",
    "explanation": "A stable regular wide-complex tachycardia in a patient with a prior infarct is treated as ventricular tachycardia, and amiodarone 150 mg over 10 minutes is the usual drug. Adenosine is not used for an uncertain wide rhythm, atropine is for bradycardia, and a stable patient with a pulse is not given an unsynchronized shock.",
    "id": 117
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "An 8-month-old infant weighing 8 kg is pale and fussy with a regular narrow tachycardia at 240 and no visible P waves. An IV is in place and the infant is alert. What is the first adenosine dose?",
    "options": {
      "A": "0.2 mg/kg, or 1.6 mg, given by rapid IV push through the line",
      "B": "0.1 mg/kg, or 0.8 mg, rapid IV push followed by a flush",
      "C": "6 mg rapid IV push, the same dose that is given to adults",
      "D": "0.01 mg/kg, or 0.08 mg, given slowly as a timed infusion over minutes"
    },
    "answer": "B",
    "explanation": "The first pediatric adenosine dose is 0.1 mg/kg to a maximum of 6 mg, which is 0.8 mg for 8 kg, pushed rapidly with a flush. The 0.2 mg/kg dose is for the second attempt, an adult dose would be an overdose for an infant, and 0.01 mg/kg is the epinephrine dose.",
    "id": 118
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "A 77-year-old woman is found unresponsive and pulseless. The monitor shows a flat line, which stays flat in a second lead with the gain turned up. What is the most appropriate treatment?",
    "options": {
      "A": "CPR with IV access and epinephrine 1 mg every 3 to 5 minutes",
      "B": "Deliver an immediate unsynchronized shock at the highest energy the monitor allows",
      "C": "Perform synchronized cardioversion at 200 joules and then resume chest compressions at once",
      "D": "Give atropine 1 mg and begin transcutaneous pacing at a rate of 80"
    },
    "answer": "A",
    "explanation": "Confirmed asystole is a nonshockable rhythm treated with CPR, epinephrine every 3 to 5 minutes and a search for causes. A shock does not help asystole, cardioversion needs a pulse and an R wave, and atropine and pacing are no longer recommended for asystole in arrest.",
    "id": 119
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 12,
    "question": "A 66-year-old man taking dipyridamole has a regular narrow tachycardia at 200 and a stable blood pressure after a failed modified Valsalva. Which adenosine dose should the medic give first?",
    "options": {
      "A": "12 mg rapid IV push because his AV node is resistant",
      "B": "6 mg rapid IV push, the standard first dose for adults with no interacting drugs",
      "C": "1 mg slow IV push over 2 minutes to limit effects",
      "D": "3 mg rapid IV push, since dipyridamole increases the drug's effect"
    },
    "answer": "D",
    "explanation": "Dipyridamole blocks adenosine uptake and prolongs its action, so the first dose is reduced to 3 mg by rapid push. A 12 mg dose could cause prolonged asystole, the standard 6 mg dose is too large for this patient, and slow administration fails because adenosine is broken down in seconds.",
    "id": 120
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 58-year-old man has had substernal chest pressure for 30 minutes. He has no allergies and takes no blood thinners, and his blood pressure is 148 over 90. What is the correct aspirin treatment?",
    "options": {
      "A": "A single 81 mg enteric-coated tablet swallowed whole with a sip of water",
      "B": "A 650 mg tablet swallowed whole to reach the highest possible blood level",
      "C": "A 162 mg tablet dissolved under the tongue for the fastest absorption",
      "D": "Chewed non-enteric-coated aspirin to a total dose of 324 mg"
    },
    "answer": "D",
    "explanation": "The standard dose is 162 to 325 mg of non-enteric-coated aspirin chewed, so 324 mg chewed fits. A single 81 mg enteric-coated tablet is too small and too slowly absorbed, 650 mg exceeds the recommended range, and aspirin is not given under the tongue.",
    "id": 121
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 64-year-old man with chest pain and a blood pressure of 130 over 84 mentions taking sildenafil 6 hours ago. A 12-lead shows an anterior STEMI. How should nitroglycerin be handled?",
    "options": {
      "A": "Give 0.4 mg sublingual now, because his pressure is above 100 and his chest pain still persists",
      "B": "Withhold nitroglycerin because phosphodiesterase-5 inhibitors can cause severe hypotension",
      "C": "Give half a dose of 0.2 mg and monitor his pressure",
      "D": "Give nitroglycerin paste in place of the sublingual dose instead"
    },
    "answer": "B",
    "explanation": "Sildenafil within 24 hours with nitrates risks profound, refractory hypotension, so nitroglycerin is withheld in any form. A normal pressure does not remove that risk, a half dose has the same interaction, and paste is also a nitrate with the same danger.",
    "id": 122
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 56-year-old woman has chest pain and a 12-lead with 2 mm ST elevation in leads II, III and aVF, and depression in I and aVL. Her blood pressure is 96 over 60 with clear lungs. What is the best next step?",
    "options": {
      "A": "Give nitroglycerin 0.4 mg sublingual, then repeat the ECG after 5 minutes",
      "B": "Give a 1000 mL fluid bolus quickly and withhold the 12-lead",
      "C": "Record a right-sided lead V4R before considering any nitroglycerin dose",
      "D": "Start a dopamine infusion at once and skip any further ECG leads"
    },
    "answer": "C",
    "explanation": "Inferior ST elevation with a low pressure and clear lungs raises concern for right ventricular involvement, so V4R is checked before any nitrate. Nitroglycerin first could drop the pressure further, a liter of fluid pushed without reassessment is excessive, and dopamine skips the needed diagnostic step.",
    "id": 123
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 62-year-old man has chest pressure, and the 12-lead shows 3 mm ST elevation in V1 through V4 with reciprocal depression in the inferior leads. Which artery is the most likely culprit?",
    "options": {
      "A": "The left anterior descending artery supplying the front wall and septum",
      "B": "The right coronary artery supplying the inferior wall and right ventricle",
      "C": "The left circumflex artery supplying the high lateral wall only",
      "D": "The posterior descending artery supplying the back wall of the ventricle"
    },
    "answer": "A",
    "explanation": "ST elevation in V1 through V4 marks an anteroseptal infarction, which is the territory of the left anterior descending artery. The right coronary artery produces inferior changes, the circumflex produces lateral changes in I, aVL, V5 and V6, and a posterior branch produces anterior ST depression, not elevation.",
    "id": 124
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 67-year-old man with chest pain has horizontal ST depression and tall R waves in V1 through V3, with no ST elevation elsewhere. What is the best next action?",
    "options": {
      "A": "Treat as unstable angina and give no further leads or tests",
      "B": "Place posterior leads V7 to V9, seeking 0.5 mm of elevation",
      "C": "Place the right-sided lead V4R to look for right ventricular infarction",
      "D": "Repeat the standard 12-lead in 1 hour with the same electrodes"
    },
    "answer": "B",
    "explanation": "ST depression with tall R waves in V1 to V3 is the mirror image of a posterior infarction, and posterior leads V7 to V9 confirm it when elevation of 0.5 mm or more appears. Stopping at unstable angina misses an occlusion, V4R looks at the right ventricle, and waiting an hour wastes time.",
    "id": 125
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 59-year-old man has a STEMI on the 12-lead and a stable blood pressure. The closest hospital, 12 minutes away, has no catheterization lab. A PCI center is 28 minutes away. What is the best destination?",
    "options": {
      "A": "The closest emergency department to give fibrinolytics immediately on arrival",
      "B": "The closest emergency department for stabilization before any transfer is arranged",
      "C": "The nearest community clinic for a repeat ECG and observation",
      "D": "The PCI center, with a STEMI alert and a transmitted 12-lead"
    },
    "answer": "D",
    "explanation": "With a stable patient and a PCI center within the system's time goals, direct transport with early activation gives the fastest reperfusion. The nearer hospital would add a transfer delay, fibrinolysis is used only when PCI cannot be reached in about 120 minutes, and a clinic offers no treatment.",
    "id": 126
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 29-year-old man has sharp chest pain that eases when he leans forward. The 12-lead shows diffuse concave ST elevation, PR depression and no reciprocal changes. His blood pressure is 124 over 76. What is the most likely cause?",
    "options": {
      "A": "Acute pericarditis, managed with transport and analgesia, not cath lab activation",
      "B": "Acute anterior STEMI, requiring immediate catheterization laboratory activation by the medic",
      "C": "Pulmonary embolism, requiring immediate fibrinolytic therapy in the ambulance right now",
      "D": "Aortic dissection, requiring high-dose heparin before the patient leaves the scene"
    },
    "answer": "A",
    "explanation": "Diffuse concave elevation with PR depression and pain eased by leaning forward is the classic picture of pericarditis. A STEMI would follow one coronary territory with reciprocal changes, fibrinolytics are not field treatment for embolism, and heparin would be harmful in a suspected dissection.",
    "id": 127
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 66-year-old man with long-standing hypertension has sudden tearing chest pain radiating to his back. Blood pressure is 188 over 102 in the right arm and 148 over 80 in the left. What is the best action?",
    "options": {
      "A": "Give aspirin 324 mg chewed and start heparin to treat a presumed anterior infarction before leaving",
      "B": "Give nitroglycerin until the pain eases and the pressure falls below 120",
      "C": "Withhold antiplatelets and anticoagulants, treat pain, limit pressure rises and alert the hospital",
      "D": "Hold him flat with no monitoring and delay transport for a second set"
    },
    "answer": "C",
    "explanation": "Tearing back pain with a pressure difference of 40 mmHg between the arms suggests aortic dissection, in which antiplatelets and anticoagulants are harmful, so they are withheld while pain is controlled. Aspirin and heparin risk bleeding, dropping the pressure sharply is unsafe, and delaying transport is wrong.",
    "id": 128
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 70-kg man with an anterior STEMI still has pain at 8 out of 10 after 3 doses of nitroglycerin. His pressure is 138 over 84 and his respirations are 18. What is an appropriate analgesic dose?",
    "options": {
      "A": "Morphine 10 mg IV given as a single rapid push",
      "B": "Fentanyl 200 micrograms IV given as a single rapid push, then repeated every 5 minutes",
      "C": "Ketorolac 30 mg IV push to treat the inflammatory pain",
      "D": "Fentanyl 25 to 50 micrograms IV, repeated cautiously as needed"
    },
    "answer": "D",
    "explanation": "Fentanyl at 25 to 50 micrograms IV, repeated carefully, matches the usual field dose of about 0.5 to 1 microgram per kilogram. Morphine 10 mg is too large for a first dose, 200 micrograms of fentanyl is a dangerous overdose, and ketorolac is a nonsteroidal drug that is avoided in infarction.",
    "id": 129
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 13,
    "question": "A 53-year-old woman with chest discomfort has an oxygen saturation of 97 percent on room air, clear lungs and a normal respiratory effort. Her 12-lead shows an inferior STEMI. What is the correct approach to oxygen?",
    "options": {
      "A": "Give oxygen by nonrebreather mask at 15 L/min to all infarction patients",
      "B": "Withhold supplemental oxygen because her saturation is adequate",
      "C": "Give oxygen by nasal cannula at 6 L/min until the pain resolves",
      "D": "Give oxygen by bag-mask ventilation for 5 minutes before the first dose"
    },
    "answer": "B",
    "explanation": "Oxygen is given when the saturation is below 90 percent or the patient is in distress or shock, and a saturation of 97 percent does not need it. Routine high-flow oxygen and routine nasal oxygen add no benefit and may increase injury, and bag-mask ventilation is unnecessary in a breathing patient.",
    "id": 130
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A paramedic is leading the resuscitation of a 66-year-old man who collapsed at a gym. The medic evaluates the compressor's technique. Which description of the compressions meets current standards for an adult?",
    "options": {
      "A": "A rate of 100 to 120 per minute, at least 2 inches deep, with full recoil",
      "B": "A rate of 80 to 100 per minute, about 1.5 inches deep, with the hands resting between pushes",
      "C": "A rate of 120 to 140 per minute, about 3 inches deep, with full recoil",
      "D": "A rate of 100 to 120 per minute, about 1 inch deep, with continuous leaning"
    },
    "answer": "A",
    "explanation": "The standard is a rate of 100 to 120 per minute, a depth of at least 2 inches but no more than 2.4 inches and complete recoil. A slow rate and shallow depth give poor flow, a very fast rate and excessive depth risk injury and poor filling, and leaning on the chest prevents the heart from refilling.",
    "id": 131
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A 58-year-old woman is in VF. Two shocks have been delivered with 2 minutes of CPR after each, and IV access is established. The rhythm check shows persistent VF. Which drug is given next?",
    "options": {
      "A": "Atropine 1 mg IV push, repeated every 3 to 5 minutes",
      "B": "Adenosine 6 mg rapid IV push followed by a saline flush",
      "C": "Epinephrine 1 mg IV push, repeated every 3 to 5 minutes",
      "D": "Calcium chloride 1 gram slow IV push over 10 minutes"
    },
    "answer": "C",
    "explanation": "After the second failed shock, epinephrine 1 mg is given and repeated every 3 to 5 minutes. Atropine has no role in arrest, adenosine treats supraventricular tachycardia in a patient with a pulse, and calcium chloride is reserved for specific causes such as hyperkalemia.",
    "id": 132
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A 70-year-old man remains in VF after the third shock and a dose of epinephrine. The paramedic wants to give amiodarone. What is the correct first dose?",
    "options": {
      "A": "150 mg IV push, followed by a second dose of 300 mg",
      "B": "300 mg IV or IO push, then 150 mg if needed",
      "C": "50 mg IV push, followed by 25 mg as the second dose",
      "D": "5 mg/kg IV push, followed by 2.5 mg/kg as the second dose"
    },
    "answer": "B",
    "explanation": "The adult cardiac arrest dose of amiodarone is 300 mg first, followed by 150 mg if needed. Reversing the order gives the wrong dosing, 50 mg is far too small, and 5 mg/kg is the pediatric dose.",
    "id": 133
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A 74-year-old man in cardiac arrest has a supraglottic airway in place and compressions are ongoing. At what rate should ventilations be delivered?",
    "options": {
      "A": "30 breaths per minute, paused after every 30 compressions to keep the ratio",
      "B": "20 breaths per minute, timed with each compression",
      "C": "2 breaths after every 30 compressions with a pause for each",
      "D": "1 breath every 6 seconds, about 10 per minute, without pausing"
    },
    "answer": "D",
    "explanation": "With an advanced airway in place, compressions are continuous and ventilations are given once every 6 seconds. A rate of 30 or 20 per minute causes overventilation and reduces blood return, and pausing for 2 breaths after 30 compressions is the ratio used before an advanced airway.",
    "id": 134
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "During resuscitation of a 55-year-old man, the capnography reading rises abruptly from 12 mmHg to 42 mmHg during compressions. What does this finding most likely mean?",
    "options": {
      "A": "The advanced airway has slipped into the esophagus and lost its seal",
      "B": "The compressor has become fatigued and is pressing far too hard",
      "C": "The patient has developed a tension pneumothorax on the left side",
      "D": "Return of spontaneous circulation, so pause and check for a pulse"
    },
    "answer": "D",
    "explanation": "A sudden rise in end-tidal carbon dioxide to 35 to 40 mmHg or more is often the first sign of ROSC, so the team checks for a pulse at the next planned pause. An esophageal tube would lose the waveform, fatigue would lower the reading, and a tension pneumothorax lowers it.",
    "id": 135
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A rescuer finds a 45-year-old man in a snowbank, pulseless and cold, with a core temperature of 26 degrees C. The monitor shows VF. What is the best approach?",
    "options": {
      "A": "Declare him dead because of the lack of a pulse and the cold",
      "B": "Begin CPR, deliver one shock, then rewarm and treat gently before further attempts",
      "C": "Deliver 3 stacked shocks immediately and give epinephrine every 3 minutes throughout",
      "D": "Stop compressions to avoid damaging the cold heart and wait for rewarming"
    },
    "answer": "B",
    "explanation": "In severe hypothermia, CPR is started, one shock is attempted for VF and further shocks and drugs wait until rewarming. Death cannot be declared until the patient is warm, stacked shocks and repeated epinephrine are less effective in a cold heart, and stopping compressions removes the only circulation.",
    "id": 136
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A 28-year-old woman at 32 weeks of gestation collapses in a shopping mall and is found pulseless. Compressions have begun. What adjustment helps her circulation?",
    "options": {
      "A": "Place her in the left lateral position with the legs elevated during compressions",
      "B": "Give high-dose epinephrine 5 mg IV before the next shock",
      "C": "Perform manual left uterine displacement while compressing on a firm surface",
      "D": "Delay compressions until the obstetric team arrives to assess the baby"
    },
    "answer": "C",
    "explanation": "At 20 weeks or more the uterus can compress the vena cava, so the uterus is pushed to the left by hand during compressions on a firm surface. A lateral position makes compressions ineffective, high-dose epinephrine is not recommended, and delaying compressions endangers both patients.",
    "id": 137
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A 79-year-old man has had an unwitnessed arrest at home, with no bystander CPR. After 25 minutes of ALS with asystole throughout, no shock and no ROSC, what is the best step?",
    "options": {
      "A": "Contact medical control and follow the termination of resuscitation protocol",
      "B": "Continue resuscitation indefinitely until the receiving hospital accepts him",
      "C": "Stop all efforts at once without consulting anyone about the decision",
      "D": "Give a third dose of amiodarone and begin transcutaneous pacing"
    },
    "answer": "A",
    "explanation": "The case meets the termination criteria, so the medic consults medical control and follows protocol before stopping. Continuing without limit wastes resources and dignity, stopping without consultation breaks protocol, and amiodarone and pacing have no role in asystole.",
    "id": 138
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A 5-year-old child weighing 20 kg is in VF after drowning in a pool. The paramedic prepares the first defibrillation. What energy is correct?",
    "options": {
      "A": "20 joules, equal to 1 joule per kilogram",
      "B": "60 joules, equal to 3 joules per kilogram",
      "C": "40 joules, equal to 2 joules per kilogram",
      "D": "200 joules, the standard adult biphasic dose for all patients"
    },
    "answer": "C",
    "explanation": "The first pediatric shock is 2 joules per kilogram, so 20 kg requires 40 joules. A dose of 20 joules is half the correct energy and 60 joules fits neither the first dose nor the later doses of at least 4 joules per kilogram, while 200 joules is the adult dose and is too high for a first shock in a young child.",
    "id": 139
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 14,
    "question": "A 60-year-old man achieves ROSC after 14 minutes. His saturation reads 100 percent on 100 percent oxygen, pressure is 108 over 64 and the 12-lead shows no ST elevation. What oxygen strategy is best?",
    "options": {
      "A": "Keep 100 percent oxygen running until the patient reaches the hospital",
      "B": "Remove all supplemental oxygen to avoid free radical injury right now",
      "C": "Give oxygen only if the saturation falls below 80 percent",
      "D": "Titrate oxygen to keep the saturation between 92 and 98 percent"
    },
    "answer": "D",
    "explanation": "After ROSC the goal is a saturation of 92 to 98 percent, because hyperoxia may worsen brain and heart injury. Staying at full oxygen after the saturation reaches 100 percent is hyperoxia, removing all oxygen risks hypoxia, and waiting until the saturation drops below 80 percent allows dangerous hypoxia.",
    "id": 140
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 72-year-old man with a history of heart failure is sitting upright, gasping, with a saturation of 84 percent, bilateral crackles and a blood pressure of 170 over 100. What is the best initial treatment?",
    "options": {
      "A": "A 500 mL normal saline bolus followed by a repeat dose",
      "B": "Albuterol nebulizer treatment and an IV corticosteroid dose now",
      "C": "CPAP at 5 to 10 cm H2O with nitroglycerin 0.4 mg sublingual",
      "D": "Morphine 10 mg IV push to reduce his anxiety and his breathing rate"
    },
    "answer": "C",
    "explanation": "Acute pulmonary edema with a high pressure responds to CPAP, which improves oxygenation, and to nitroglycerin, which lowers preload and afterload. A fluid bolus would worsen the congestion, albuterol and steroids treat asthma and not edema, and morphine in a large dose risks respiratory depression and is no longer routine.",
    "id": 141
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 66-year-old man 2 hours after the onset of chest pain has a blood pressure of 78 over 50, a pulse of 104, clear mentation, cool skin and bilateral crackles. What is the best management?",
    "options": {
      "A": "A 1000 mL normal saline bolus to raise the pressure quickly",
      "B": "Nitroglycerin 0.4 mg sublingual to relieve the ongoing chest pain and lower preload",
      "C": "High-dose furosemide alone, withholding any vasoactive drug until later",
      "D": "A vasopressor such as norepinephrine, with small cautious fluid challenges"
    },
    "answer": "D",
    "explanation": "Cardiogenic shock with pulmonary congestion needs pressure support with a vasopressor and very careful fluid. A liter of saline would worsen the edema, nitroglycerin would drop an already low pressure, and a diuretic alone cannot support perfusion in a hypotensive patient.",
    "id": 142
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 34-year-old man falls from a ladder and has weakness in both legs. His blood pressure is 82 over 50, pulse 52, skin warm and dry. No external bleeding is seen. What is the likely cause and treatment?",
    "options": {
      "A": "Neurogenic shock, treated with fluid and a vasopressor if low",
      "B": "Hemorrhagic shock, treated with 2 liters of fluid and a tourniquet",
      "C": "Tension pneumothorax, treated with immediate needle decompression of the left chest",
      "D": "Anaphylactic shock, treated with epinephrine 0.3 mg by intramuscular injection"
    },
    "answer": "A",
    "explanation": "Hypotension with a slow pulse and warm, dry skin after spinal trauma is neurogenic shock, treated with fluid and a vasopressor. Hemorrhage causes a fast pulse and cool skin, tension pneumothorax shows respiratory distress and absent breath sounds, and anaphylaxis has hives, wheezing or swelling after an exposure.",
    "id": 143
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 24-year-old woman develops hives, wheezing, a swollen tongue and a pressure of 80 over 44 after eating peanuts. She weighs 60 kg. What is the first drug and dose?",
    "options": {
      "A": "Diphenhydramine 50 mg IV push before any other treatment is given",
      "B": "Epinephrine 0.3 to 0.5 mg of 1 mg/mL IM",
      "C": "Albuterol 2.5 mg by nebulizer as the only first treatment given",
      "D": "Methylprednisolone 125 mg IV push as the only first treatment given"
    },
    "answer": "B",
    "explanation": "Anaphylaxis with airway and circulatory compromise is treated first with intramuscular epinephrine in the lateral thigh. Diphenhydramine, albuterol and steroids are adjuncts that do not reverse shock or airway swelling, and giving them first delays the one drug that saves life.",
    "id": 144
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 31-year-old man has a stab wound to the left chest. He is anxious with a pressure of 76 over 58, distended neck veins, clear breath sounds and muffled heart tones. What is the most likely problem?",
    "options": {
      "A": "Cardiac tamponade, requiring rapid transport, oxygen and a modest fluid bolus",
      "B": "Tension pneumothorax, requiring immediate needle decompression of the left chest wall",
      "C": "Hemorrhagic shock from a lung laceration, requiring a large fluid load",
      "D": "Cardiogenic shock from an infarction, requiring nitroglycerin and CPAP"
    },
    "answer": "A",
    "explanation": "Penetrating chest trauma with hypotension, distended neck veins and muffled heart sounds is Beck triad, so tamponade is likely. Tension pneumothorax would have absent breath sounds on the injured side, hemorrhage would flatten the neck veins, and an infarction does not fit a stab wound.",
    "id": 145
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 3-year-old child weighing 15 kg has had vomiting and diarrhea for 2 days. She is lethargic with cool hands, a pulse of 170 and a capillary refill of 5 seconds. What is the appropriate first fluid bolus?",
    "options": {
      "A": "150 mL of normal saline over 1 hour followed by observation",
      "B": "750 mL of normal saline as rapidly as the IV allows",
      "C": "300 mL of isotonic crystalloid, then reassess her perfusion",
      "D": "30 mL of normal saline given by slow infusion over 3 hours"
    },
    "answer": "C",
    "explanation": "A child in hypovolemic shock receives 20 mL/kg of isotonic crystalloid, which is 300 mL for 15 kg, followed by reassessment. A dose of 150 mL given slowly is too small, 750 mL is a 50 mL/kg overload, and 30 mL over hours does not correct shock.",
    "id": 146
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 68-year-old man has sudden severe abdominal and back pain, a pulsatile abdominal mass and a blood pressure of 84 over 50. What is the best treatment approach?",
    "options": {
      "A": "Palpate the mass deeply to find its size and report it",
      "B": "Give small boluses to hold the pressure near 80 to 90",
      "C": "Give a large 2-liter fluid bolus to return the pressure to normal",
      "D": "Give nitroglycerin 0.4 mg sublingual to relieve the severe pain"
    },
    "answer": "B",
    "explanation": "A leaking aortic aneurysm needs permissive hypotension, with small boluses to keep the systolic pressure at about 80 to 90, and rapid transport to a vascular surgeon. Deep palpation can cause rupture, a large bolus can raise the pressure and increase bleeding, and nitroglycerin would drop an already low pressure.",
    "id": 147
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 58-year-old man with a known history of hypertension has a blood pressure of 196 over 112. He has no headache, chest pain, vision change or weakness and ran out of his pills 2 days ago. What is the best approach?",
    "options": {
      "A": "Give nitroglycerin 0.4 mg sublingual every 5 minutes until his pressure falls below 140 over 90",
      "B": "Give amiodarone 150 mg IV over 10 minutes to lower his pressure",
      "C": "Give a 500 mL saline bolus to improve his sense of well-being",
      "D": "Recognize no organ injury, recheck the pressure and arrange follow-up without field treatment"
    },
    "answer": "D",
    "explanation": "A high pressure without symptoms or signs of organ damage is not a hypertensive emergency, and aggressive lowering in the field can cause harm, so the plan is to reassess and refer. Nitroglycerin to a set target risks hypotension, amiodarone is an antiarrhythmic and saline would raise the pressure.",
    "id": 148
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 52-year-old man collapsed during a sprint at a recreational soccer game with no warning and woke within a minute. He is now alert with normal vital signs. Which feature most strongly suggests a cardiac cause?",
    "options": {
      "A": "Nausea and sweating for a minute before the faint",
      "B": "Loss of consciousness during exertion with no warning symptoms",
      "C": "A faint after standing up quickly from a seated position",
      "D": "A faint soon after the sight of blood during a first aid class"
    },
    "answer": "B",
    "explanation": "Syncope during exertion without a prodrome is a red flag for a dangerous arrhythmia or a structural cardiac problem. Nausea and sweating before a faint, a faint on standing and a faint at the sight of blood are typical of vasovagal and orthostatic syncope, which are usually benign.",
    "id": 149
  },
  {
    "domain": "cardiology_resuscitation",
    "chapter": 15,
    "question": "A 45-year-old woman has been vomiting blood. Her pulse is 118 and her systolic pressure is 94. Using the shock index, what is the best interpretation?",
    "options": {
      "A": "A shock index of 0.8, which is normal and requires no further action",
      "B": "A shock index of 0.5, which is the expected value for a healthy woman of her age group",
      "C": "A shock index of 1.26, which indicates significant shock despite a pressure above 90",
      "D": "A shock index of 2.5, which indicates complete cardiac arrest"
    },
    "answer": "C",
    "explanation": "Dividing the pulse of 118 by the pressure of 94 gives about 1.26, well above 0.9, and it shows significant shock even though the pressure is still above 90. A value of 0.8 or 0.5 does not match the numbers, and a value of 2.5 would not mean arrest in a patient who has a pulse.",
    "id": 150
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 29-year-old driver is found with a steering wheel bent toward the dashboard after a frontal crash at 55 miles per hour. He is anxious and has bruising across the lower chest. Which injury is the paramedic most concerned about?",
    "options": {
      "A": "Isolated fracture of the radius and wrist from bracing both hands against the steering wheel",
      "B": "Cervical hyperextension injury limited to the posterior neck muscles after a sudden rear impact",
      "C": "Blunt thoracic injury, including aortic tear, from sudden deceleration of the chest",
      "D": "Posterior hip dislocation caused by contact between the knee and the dashboard during the crash"
    },
    "answer": "C",
    "explanation": "A deformed steering wheel with chest bruising signals a second collision in which the chest struck the wheel, and the internal organs then continue forward, so deceleration injury to the aorta, heart and lungs is the main concern. A wrist or forearm fracture is possible but not life threatening and is not suggested by this finding. Cervical hyperextension is typical of rear impact, not a frontal crash with a chest imprint. A hip dislocation relates to a knee striking the dashboard, which this wheel finding does not show.",
    "id": 151
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 45-year-old man has a deep thigh laceration that is spurting bright red blood. Direct pressure with a thick dressing has failed after 2 minutes. What is the next action?",
    "options": {
      "A": "Apply a tourniquet just above the wound and tighten it until bleeding stops",
      "B": "Elevate the leg well above the heart and keep holding pressure for another 10 minutes",
      "C": "Remove the soaked dressing and replace it with a fresh dressing to check the wound",
      "D": "Apply a tourniquet directly over the knee joint so that the strap cannot slip downward"
    },
    "answer": "A",
    "explanation": "Life-threatening limb bleeding that does not stop with firm direct pressure calls for a tourniquet applied just above the wound on the limb until bleeding and the distal pulse stop. Elevation alone and a longer wait waste time while the patient loses blood. Removing the dressing tears away forming clot, so more gauze is stacked over the old one instead. A tourniquet placed over a joint is ineffective because the vessels and bone prevent compression and it can injure the joint.",
    "id": 152
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 6-year-old girl is thrown from a bicycle and is pale with a heart rate of 150. Her systolic blood pressure is 80 mm Hg. Using the field triage guideline, how is the blood pressure interpreted?",
    "options": {
      "A": "Normal, because healthy children tolerate systolic pressures below 90 mm Hg without any harm",
      "B": "Borderline, so the child should be observed on scene and rechecked in 30 minutes",
      "C": "Normal for her age, since the formula requires only a systolic pressure above 60 mm Hg",
      "D": "Hypotensive, because the threshold for her age is 70 plus twice her age, or 82"
    },
    "answer": "D",
    "explanation": "The lower limit for children under 10 years is 70 plus twice the age in years, so for a 6-year-old it is 82 mm Hg, and a pressure of 80 meets the red criterion for trauma center care. The claim that children tolerate pressures under 90 is not supported, since children compensate until very late and then collapse. Waiting to recheck delays care for decompensated shock. A threshold of 60 is not used for a 6-year-old in the guideline.",
    "id": 153
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 52-year-old woman has a gunshot wound to the right groin with heavy bleeding. A limb tourniquet cannot be placed because the wound is too proximal. What is the best control method?",
    "options": {
      "A": "Cover the wound with an occlusive dressing and transport rapidly without applying any firm pressure",
      "B": "Pack the wound tightly with hemostatic gauze and hold firm pressure for 3 minutes",
      "C": "Place a wide tourniquet around the whole abdomen at the level of the navel and tighten it",
      "D": "Apply a splint to the whole leg and elevate it while giving a rapid large fluid bolus"
    },
    "answer": "B",
    "explanation": "Junctional wounds in the groin, axilla or neck cannot take a limb tourniquet, so the standard method is to pack the wound track with gauze directly onto the bleeding vessel and hold firm pressure for at least 3 minutes. An occlusive dressing without pressure does not stop arterial bleeding. An abdominal tourniquet is not an accepted field technique and would harm the organs. Splinting and elevation address a fracture, not a bleeding vessel, and fluids would not control the source.",
    "id": 154
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 24-year-old man with a 6-minute-old stab wound to the chest has a heart rate of 132 and a systolic blood pressure of 78 mm Hg. He is awake and talking and has a radial pulse. He has no head injury. What is the resuscitation target?",
    "options": {
      "A": "A systolic pressure of 120 mm Hg using repeated large crystalloid boluses of 2 liters each",
      "B": "A normal heart rate of 80 using rapid fluid infusion until the patient is calm and pink",
      "C": "A systolic pressure of 80 to 90 mm Hg with small boluses while transporting for surgery",
      "D": "Complete withholding of all fluid even if the radial pulse disappears and mentation worsens"
    },
    "answer": "C",
    "explanation": "With uncontrolled torso bleeding and no head injury, permissive hypotension keeps the systolic pressure near 80 to 90 mm Hg, or a radial pulse with good mentation, using small boluses until surgery can stop the bleeding. Large boluses dilute clotting factors, pop forming clots and cool the patient. Chasing a normal heart rate with rapid infusion does the same harm. Withholding all fluid is wrong when the radial pulse is lost, since perfusion then fails.",
    "id": 155
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 38-year-old woman fell from a ladder and has an altered mental status with a GCS of 10 and a blood pressure of 88 over 50 mm Hg. Bleeding appears to be internal. How does her head injury change the resuscitation plan?",
    "options": {
      "A": "Permissive hypotension should still be used, with a target systolic pressure near 70 mm Hg",
      "B": "Fluids should be withheld completely until a computed tomography scan of the head is completed",
      "C": "A lower pressure protects the injured brain by reducing its blood supply and swelling",
      "D": "A higher target, at least 110 mm Hg, is needed to perfuse the brain"
    },
    "answer": "D",
    "explanation": "An injured brain loses autoregulation, so low pressure causes secondary injury. Adults with suspected traumatic brain injury need a systolic pressure of at least 110 mm Hg, which overrides permissive hypotension. A target of 70 would deepen cerebral ischemia. Withholding fluid until imaging is wrong, because the patient cannot wait with that pressure. The idea that low pressure protects the brain reverses the physiology, since the brain depends on adequate perfusion pressure.",
    "id": 156
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 60-year-old man was struck by a truck 90 minutes ago and has signs of hemorrhagic shock with a systolic pressure of 84 mm Hg. Which statement about tranexamic acid (TXA) is correct?",
    "options": {
      "A": "Give 1 gram IV over 10 minutes because he is within 3 hours of injury",
      "B": "Withhold TXA because it only works when given within the first 30 minutes after injury",
      "C": "Give 1 gram as a rapid IV push over 15 seconds to save scene time and effort",
      "D": "Give TXA only after 6 hours have passed so that clots have already formed first"
    },
    "answer": "A",
    "explanation": "The standard regimen is a 1 gram infusion over 10 minutes within 3 hours of injury, and this patient is at 90 minutes, so he qualifies. TXA benefits patients treated earlier, but it is not limited to a 30-minute window. A rapid push risks hypotension, which is why the infusion is slow. Waiting 6 hours is harmful, because TXA given more than 3 hours after injury may raise the chance of death from bleeding.",
    "id": 157
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 70-kg adult is hit by a car. His heart rate is 125, respiratory rate is 32, systolic pressure is 86 mm Hg, and he is confused with cool, pale skin. Which hemorrhage class does this best match?",
    "options": {
      "A": "Class I, with a loss under 15 percent of blood volume and normal vital signs",
      "B": "Class II, with a loss of 15 to 30 percent and a normal systolic blood pressure",
      "C": "Class III, with a loss of 30 to 40 percent of blood volume",
      "D": "Class IV, with a loss above 40 percent and absent central pulses and apnea"
    },
    "answer": "C",
    "explanation": "A heart rate above 120, a respiratory rate of 30 to 40, falling pressure, confusion and cool pale skin match class III, a loss of roughly 1,500 to 2,000 mL. Class I has near-normal vital signs and only mild anxiety. Class II shows a rise in heart rate but preserves the systolic pressure. Class IV is lethargy with a heart rate above 140, a barely detectable pulse pressure and a loss over 40 percent, which is more severe than this patient.",
    "id": 158
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 41-year-old man has a pelvic fracture suspected after a crush injury, with a blood pressure of 82 over 48 and a heart rate of 130. Where should the pelvic binder be centered?",
    "options": {
      "A": "Over the iliac crests at the level of the belt line and waistband",
      "B": "Centered over the greater trochanters of both femurs at the level of the hips",
      "C": "Over the lower abdomen just above the umbilicus to compress the abdominal organs",
      "D": "Over the knees only, with the thighs tied together at the ankles"
    },
    "answer": "B",
    "explanation": "A binder is centered over the greater trochanters, which reduces the pelvic ring volume and compresses the bleeding surfaces. A binder at the iliac crests sits too high and can widen the lower pelvis. A wrap on the lower abdomen compresses the abdominal organs without stabilizing the pelvic ring. The knees and ankles can be tied to help, but the binder itself must sit over the trochanters.",
    "id": 159
  },
  {
    "domain": "trauma",
    "chapter": 16,
    "question": "A 7-month pregnant woman, 31 years old, is in a car crash and has a heart rate of 118 and a blood pressure of 104 over 62 mm Hg. She is anxious and has lower abdominal pain. What best describes her status?",
    "options": {
      "A": "She is stable, because her blood pressure is normal for a patient of any age or condition",
      "B": "She may be in early shock, since pregnancy masks signs until much blood is lost",
      "C": "She is in neurogenic shock, because tachycardia always signals spinal injury",
      "D": "She is in class I hemorrhage only, since pregnant patients cannot lose enough blood to matter"
    },
    "answer": "B",
    "explanation": "Pregnancy raises blood volume, so a patient can lose a third or more before the blood pressure falls, and the fetus suffers before the mother shows hypotension, so tachycardia and pain in this setting suggest early shock. Calling her stable based on a normal pressure misses compensation. Tachycardia does not point to neurogenic shock, which causes a slow heart rate with hypotension. The statement that pregnant patients cannot lose blood is false, and placental abruption is a real threat.",
    "id": 160
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 22-year-old man was hit in the head with a bat. His eyes open to pain, he says only inappropriate words, and he withdraws his arm from pain. What is his Glasgow Coma Scale score?",
    "options": {
      "A": "A total of 6, from eye 1, verbal 2 and motor 3",
      "B": "A total of 7, from eye 2, verbal 2 and motor 3",
      "C": "A total of 9, from eye 2, verbal 3 and motor 4",
      "D": "A total of 12, from eye 3, verbal 4 and motor 5"
    },
    "answer": "C",
    "explanation": "Eye opening to pain scores 2, inappropriate words score 3, and withdrawal from pain scores 4, which totals 9. The total of 6 uses scores for no eye opening, incomprehensible sounds and abnormal flexion. The total of 7 uses incomprehensible sounds and flexion, which were not seen. The total of 12 uses eye opening to voice, confused speech and localizing pain, all of which are better responses than this patient gave.",
    "id": 161
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 35-year-old woman with a head injury has a GCS that has fallen from 11 to 8, a dilated and fixed left pupil, and extensor posturing. Her saturation is 97 percent. What ventilation approach is correct?",
    "options": {
      "A": "Ventilate at 10 breaths per minute without monitoring, since hyperventilation is never allowed",
      "B": "Ventilate at 30 breaths per minute with a target ETCO2 of 20 mm Hg",
      "C": "Ventilate to keep the ETCO2 at 45 to 50 mm Hg to dilate cerebral vessels",
      "D": "Ventilate at about 20 breaths per minute with a target ETCO2 of 30 to 35 mm Hg"
    },
    "answer": "D",
    "explanation": "Signs of herniation justify brief controlled hyperventilation, guided by capnography, at about 20 breaths per minute in an adult to reach an ETCO2 of 30 to 35 mm Hg. Ventilating at a fixed slow rate without monitoring fails to treat the herniation. A very fast rate with an ETCO2 of 20 causes severe vasoconstriction and ischemia. Allowing carbon dioxide to rise to 45 to 50 dilates vessels and raises intracranial pressure, which is the reverse of the goal.",
    "id": 162
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 28-year-old man crashed his car at low speed and has no neck pain, normal mentation, no intoxication, no neurologic deficit and no other painful injury. What is the correct approach to spinal motion restriction?",
    "options": {
      "A": "Selective assessment applies, and he meets criteria to be cleared without a collar",
      "B": "Full immobilization on a long backboard with a rigid collar is required for every crash victim",
      "C": "A collar is placed on him, but only after he first walks to the stretcher on his own",
      "D": "Motion restriction is required because the mechanism involved a motor vehicle crash at any speed"
    },
    "answer": "A",
    "explanation": "Under NEXUS-type criteria, a patient with no midline tenderness, no deficit, normal alertness, no intoxication and no distracting injury can be cleared, which is the basis of selective motion restriction. Routine backboarding of every crash victim is outdated and causes harm. Having him walk to the stretcher defeats the purpose of restriction if he truly needed it. A vehicle crash alone is not sufficient reason, since the decision depends on clinical findings.",
    "id": 163
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 50-year-old man with a stab wound to the left chest has severe dyspnea, a heart rate of 134 and a pressure of 70 over 40 mm Hg, absent breath sounds on the left and distended neck veins. What is the best next action?",
    "options": {
      "A": "Place a nonvented occlusive chest seal over the wound and continue to monitor closely",
      "B": "Give a rapid 2-liter fluid bolus through two large lines and recheck breath sounds later",
      "C": "Perform needle decompression with a large-bore needle at a recommended site",
      "D": "Apply a pelvic binder and request an advanced airway before any other treatment is given"
    },
    "answer": "C",
    "explanation": "Dyspnea, shock, absent breath sounds on one side and distended neck veins indicate tension pneumothorax, which is treated by needle decompression at the second intercostal space midclavicular line or the fourth or fifth space at the anterior axillary line. An unvented seal can make a tension worse. A large fluid bolus delays the real fix and does not relieve the obstruction. A pelvic binder addresses a different problem entirely.",
    "id": 164
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 19-year-old has a penetrating wound to the right chest with air sucking audibly on each breath. Which treatment is correct?",
    "options": {
      "A": "Cover the wound with a vented chest seal and reassess",
      "B": "Pack the wound deeply with gauze and tape all four edges of the dressing tightly",
      "C": "Insert a gloved finger into the wound and hold it there for the whole transport",
      "D": "Apply a cloth bandage over the wound and place the patient flat on the injured side"
    },
    "answer": "A",
    "explanation": "A sucking chest wound is sealed with a vented occlusive dressing, which keeps air from entering while letting trapped air out, and the patient is watched for tension. Packing the wound deeply and taping every edge can trap air and cause tension. Keeping a finger in the wound does not seal it reliably and risks infection. A cloth bandage is not airtight, and lying flat on the injured side does not treat the leak.",
    "id": 165
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 33-year-old man has multiple rib fractures after a fall. A segment of the right chest moves inward on inspiration and outward on expiration. His saturation is 88 percent. What is the most appropriate care?",
    "options": {
      "A": "Stabilize the segment with a heavy sandbag taped tightly across the ribs and chest",
      "B": "Give oxygen, provide analgesia, and assist ventilation if he tires",
      "C": "Wrap the entire chest circumferentially with a tight elastic bandage to limit motion",
      "D": "Withhold oxygen until a chest film confirms the diagnosis of flail chest"
    },
    "answer": "B",
    "explanation": "Paradoxical motion marks a flail chest, and the main problem is the lung contusion and pain. Oxygen, analgesia and positive pressure ventilation when he tires are the correct treatments. A sandbag or a tight wrap restricts chest movement and worsens hypoxia, so those methods are no longer taught. Withholding oxygen to wait for imaging is dangerous when the saturation is 88 percent.",
    "id": 166
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 26-year-old man with a stab wound to the mid chest between the nipples has a blood pressure of 78 over 60, distended neck veins, muffled heart sounds and clear breath sounds on both sides. What condition is most likely?",
    "options": {
      "A": "Tension pneumothorax on the left side with a collapsed lung and shifted trachea",
      "B": "Massive hemothorax with blood filling the right pleural space and flat neck veins",
      "C": "Cardiac tamponade from blood collecting in the pericardial sac around the heart",
      "D": "Flail chest from blunt injury with paradoxical movement of a rib segment"
    },
    "answer": "C",
    "explanation": "The triad of hypotension, distended neck veins and muffled heart sounds after a central chest stab wound points to tamponade, and clear breath sounds on both sides argue against a pneumothorax. Tension pneumothorax gives absent breath sounds on one side. Massive hemothorax gives flat neck veins and dull percussion. A flail chest requires blunt injury and paradoxical chest wall movement.",
    "id": 167
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 40-year-old woman has a stab wound to the abdomen with a loop of bowel protruding. She is alert and has stable vital signs. How should the bowel be managed?",
    "options": {
      "A": "Gently push the bowel back into the abdomen and apply a firm pressure bandage on top",
      "B": "Cover the bowel with dry gauze and tape all four sides of it tightly in place",
      "C": "Cover with a moist sterile saline dressing and a loose occlusive layer",
      "D": "Irrigate the bowel with tap water until it appears clean, then cover it with dry gauze"
    },
    "answer": "C",
    "explanation": "Eviscerated bowel is covered with a moist sterile saline dressing and a loose occlusive layer to keep it from drying, and it is not pushed back, which risks contamination and tears. Dry gauze sticks to bowel and damages it, and tight taping can compromise blood supply. Irrigating with tap water is not sterile and is not part of field care.",
    "id": 168
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 45-year-old man has a hip pain and a leg that is shortened and rotated after a motorcycle crash. His blood pressure is 84 over 50 and his heart rate is 128. What intervention is most helpful for suspected pelvic bleeding?",
    "options": {
      "A": "Repeatedly spring the iliac wings to confirm that the pelvis is truly unstable now",
      "B": "Place him prone on a long spine board to reduce all pressure on the pelvis and hips",
      "C": "Log roll him several times to inspect his back, buttocks and perineum for wounds",
      "D": "Apply a pelvic binder over the greater trochanters and use a slide transfer"
    },
    "answer": "D",
    "explanation": "A binder over the greater trochanters reduces pelvic volume and bleeding, and a slide transfer limits movement that could disrupt clots. Repeated springing of the pelvis breaks clots and is avoided. Lying prone on a board is not part of care and would worsen breathing. Repeated log rolls cause more movement of an unstable pelvis, so the back is examined once.",
    "id": 169
  },
  {
    "domain": "trauma",
    "chapter": 17,
    "question": "A 70-year-old woman on apixaban fell from standing and struck her head. She is alert with a GCS of 15 and a small scalp hematoma. What is the correct destination consideration?",
    "options": {
      "A": "Leave her at home since she has a normal GCS and no current symptoms of injury",
      "B": "Transport for head imaging, since anticoagulation raises the risk of delayed bleeding",
      "C": "Reserve transport only if she develops vomiting or new confusion during the next 24 hours",
      "D": "Take her to an urgent care clinic by private car because her injury is minor"
    },
    "answer": "B",
    "explanation": "Older adults taking an anticoagulant can have a delayed intracranial bleed after a minor fall, so imaging at a capable hospital is needed even with a normal GCS. Leaving her at home ignores the bleeding risk. Waiting for vomiting to appear delays diagnosis until the bleed is large. A private car to a clinic lacks monitoring and imaging and puts her at risk.",
    "id": 170
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A 30-year-old woman spills boiling water over her entire front trunk and her left arm. Using the rule of nines, what is the approximate percentage of TBSA burned if all areas are partial thickness?",
    "options": {
      "A": "18 percent, because only the front of the trunk is counted in a scald",
      "B": "27 percent, from 18 for the front trunk and 9 for the left arm",
      "C": "36 percent, because both the arm and the trunk count as double in an adult",
      "D": "45 percent, since every scald is estimated at a larger value in women"
    },
    "answer": "B",
    "explanation": "In an adult the front of the trunk is 18 percent and one whole arm is 9 percent, so the total is 27 percent. Counting only the trunk leaves out the arm. Doubling both areas has no basis in the rule of nines. Sex does not change the percentages, and no adjustment exists that would raise a scald estimate to 45 percent.",
    "id": 171
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A 2-year-old child has a scald to a hand from hot tea. The burn is red, moist and blistered, and the child is crying. Which first-aid measure is correct?",
    "options": {
      "A": "Cool the hand under running tap water for up to 20 minutes, then cover",
      "B": "Apply ice directly to the hand until the redness fades completely and pain stops",
      "C": "Rub butter over the blisters to soothe the skin, then wrap the hand with gauze",
      "D": "Pop every blister to drain the fluid, then apply a thick layer of cream to the hand"
    },
    "answer": "A",
    "explanation": "Cool running water for up to 20 minutes soon after a small scald reduces depth and pain, and a loose clean covering follows. Ice causes vasoconstriction and deepens the injury. Butter and home remedies hold in heat and must be scrubbed off at the hospital. Breaking blisters opens the wound to infection, and creams hide the wound. A burn of the hand also meets burn center referral criteria.",
    "id": 172
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A 55-year-old man weighing 80 kg has a 30 percent TBSA flame burn one hour after injury. Using the Parkland formula, how much fluid should be given in the first 8 hours after the burn?",
    "options": {
      "A": "2,400 mL, which is the volume for the first 8 hours at 300 mL per hour",
      "B": "3,200 mL, which is the full 24-hour estimate at 2 mL per kilogram per percent",
      "C": "4,800 mL, which is half of the 9,600 mL estimated for 24 hours",
      "D": "9,600 mL, which is the full volume to be given in the first 8 hours"
    },
    "answer": "C",
    "explanation": "Parkland gives 4 mL times 80 kg times 30 percent, or 9,600 mL over 24 hours, with half given in the first 8 hours, which is 4,800 mL. Calculating 2,400 mL does not follow from the formula. A figure of 3,200 mL uses a different formula and does not match the first 8 hours. Giving the entire 9,600 mL in 8 hours would cause fluid overload.",
    "id": 173
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A man pulled from a closed garage fire has soot in his mouth and a hoarse voice, and he is now drowsy. His pulse oximeter reads 99 percent. What is the best interpretation?",
    "options": {
      "A": "His oxygenation is normal, so room air is appropriate for the trip to the hospital",
      "B": "The oximeter is reliable, so carbon monoxide poisoning is excluded entirely in this patient",
      "C": "His reading is correct and shows only mild inhalation injury of the upper airway today",
      "D": "It cannot detect carboxyhemoglobin, so he needs 100 percent oxygen and airway planning"
    },
    "answer": "D",
    "explanation": "Standard pulse oximeters read carboxyhemoglobin as oxyhemoglobin, so a normal number in a patient with soot, hoarseness and drowsiness does not rule out carbon monoxide poisoning, and he needs 100 percent oxygen with early airway planning. Room air would delay treatment. Claiming the device excludes poisoning is false. A hoarse voice and soot indicate significant airway injury, not a mild one.",
    "id": 174
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A 45-year-old firefighter escapes an apartment fire in a coma with hypotension and no burns. The apartment contained synthetic furniture. Which antidote should be given?",
    "options": {
      "A": "Naloxone 2 mg intranasally, because a coma suggests opioid poisoning",
      "B": "Atropine 1 mg IV, because hypotension in a fire suggests a cholinergic agent",
      "C": "Calcium chloride 1 gram IV, because fire victims commonly have hypocalcemia",
      "D": "Hydroxocobalamin 5 grams IV over 15 minutes, since cyanide is likely"
    },
    "answer": "D",
    "explanation": "Smoke from burning synthetic materials releases cyanide, and coma with hypotension in a closed-space fire victim calls for hydroxocobalamin 5 grams IV over 15 minutes. Naloxone treats opioid toxicity and does not fit this history. Atropine treats cholinergic or bradycardic states and does not counter cyanide. Calcium chloride is used for hyperkalemia or calcium channel blocker poisoning, not for smoke inhalation.",
    "id": 175
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A farm worker's arm was caught in a baler. A 22-year-old has a hand amputated at the wrist, and bleeding is controlled by a tourniquet. How should the amputated part be handled?",
    "options": {
      "A": "Wrap in moist gauze, seal in a bag, and keep cool without direct ice contact",
      "B": "Place the part directly into a bucket of ice water for the whole trip to the hospital",
      "C": "Wrap in dry gauze, freeze solid with dry ice, and send it separately by another vehicle",
      "D": "Rinse with antiseptic soap, then leave the part uncovered on the stretcher"
    },
    "answer": "A",
    "explanation": "The part is wrapped in moist sterile gauze, bagged and kept cool on ice without direct contact, which preserves tissue for replantation. Placing it in ice water or against ice can freeze and damage it. Dry ice and freezing destroy tissue and sending it separately risks losing it. Soap and exposure to air dry out the part and contaminate it.",
    "id": 176
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A man has been trapped under a collapsed wall for 3 hours, and rescuers are about to lift it. He is awake with a heart rate of 110. What should the paramedic do before the load is released?",
    "options": {
      "A": "Give nothing and wait until the limb is completely free to evaluate for shock",
      "B": "Start saline and apply the monitor before release, with calcium ready",
      "C": "Give a high-dose potassium supplement to prevent cramps after release",
      "D": "Remove the compression abruptly and then assess for bleeding in the leg"
    },
    "answer": "B",
    "explanation": "Release of a crushed limb floods the circulation with potassium and myoglobin, so access, isotonic saline and a monitor are in place first, with treatment for hyperkalemia ready. Waiting until the limb is free delays protection of the kidneys and heart. Potassium is the opposite of what is needed. Releasing the weight with no preparation risks sudden cardiac arrest from hyperkalemia.",
    "id": 177
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A 24-year-old man has a tibial shaft fracture from a motorcycle crash. Two hours later his calf is tense, he has severe pain that increases with passive toe stretch, and his foot pulse is present. What is the most likely problem?",
    "options": {
      "A": "A simple bruise that will improve with elevation of the leg above the heart",
      "B": "Compartment syndrome, which can occur even when a distal pulse is present",
      "C": "A deep vein clot that needs immediate anticoagulants given in the field",
      "D": "Nerve bruising that needs only a tighter splint and ice packs on the calf"
    },
    "answer": "B",
    "explanation": "A tense limb with pain out of proportion that worsens on passive stretch indicates compartment syndrome, and the pulse is often preserved until late. A simple bruise would not produce a tense calf and severe pain on stretch. A clot does not fit a tense, painful compartment shortly after fracture, and anticoagulants would worsen bleeding. A tighter splint and ice would increase pressure and ischemia.",
    "id": 178
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "A 28-week pregnant woman is hit by a car and is pale with a heart rate of 120. She lies supine on the stretcher with a blood pressure of 94 over 60 mm Hg. What is the best positioning action?",
    "options": {
      "A": "Tilt her left or displace the uterus left to relieve vena cava compression",
      "B": "Place her flat on her back with the legs elevated above the level of the heart",
      "C": "Place her in a sitting position with her knees drawn up to the chest",
      "D": "Turn her onto the right side so the weight of the uterus rests on the vessels"
    },
    "answer": "A",
    "explanation": "After about 20 weeks the uterus can compress the vena cava when she is supine, lowering venous return, so a left tilt or manual displacement to the left relieves this. Lying flat keeps the pressure on the vein. Sitting with knees to the chest is not an accepted trauma position. The right side places the uterus on the vena cava, which is the wrong direction.",
    "id": 179
  },
  {
    "domain": "trauma",
    "chapter": 18,
    "question": "In a civilian active shooter response, a rescue task force enters a building cleared by police but not fully secured. In which zone is the team working, and what is the priority?",
    "options": {
      "A": "A cold zone, where care can be thorough and prolonged before extraction",
      "B": "A hot zone, where the team treats patients where they lie",
      "C": "A warm zone, where bleeding control and quick extraction come first",
      "D": "A decontamination zone, where the priority is washing the patient"
    },
    "answer": "C",
    "explanation": "A swept area with a remaining indirect threat is the warm zone, where rescue task forces perform quick lifesaving care, mainly bleeding control, and extract casualties. The cold zone is safe and is where treatment areas are set up. The hot zone has a direct threat and is entered only by law enforcement. A decontamination zone is for chemical or radiological exposure and does not describe this situation.",
    "id": 180
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A 70-year-old man has a heart rate of 36 and a blood pressure of 76 over 40. The paramedic gives atropine. Which receptor action explains why atropine speeds the heart?",
    "options": {
      "A": "It stimulates beta-1 receptors in the heart, which raises the heart rate directly",
      "B": "It stimulates alpha-1 receptors in the arteries, which increases the heart rate indirectly",
      "C": "It blocks muscarinic receptors, which removes the slowing effect of vagal tone",
      "D": "It blocks beta-2 receptors in the airway, which increases the heart rate"
    },
    "answer": "C",
    "explanation": "Atropine is an antimuscarinic drug, so it blocks acetylcholine from slowing the sinus and AV nodes, and the heart speeds up when vagal tone is removed. Beta-1 stimulation is how epinephrine and dopamine work, not atropine. Alpha-1 stimulation causes vasoconstriction and does not raise the heart rate directly. Beta-2 receptors are in the airway and skeletal muscle vessels, and atropine does not block them.",
    "id": 181
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A paramedic wants to give nitroglycerin to a patient with chest pain. Which pharmacokinetic reason explains why it is given under the tongue rather than swallowed?",
    "options": {
      "A": "Sublingual veins bypass the liver, avoiding first-pass loss, so it acts fast",
      "B": "Swallowing destroys all nitroglycerin in stomach acid before any reaches the blood",
      "C": "The tongue tissue contains receptors that are specific to nitroglycerin",
      "D": "Sublingual drugs are excreted by the kidney more slowly than other drugs"
    },
    "answer": "A",
    "explanation": "Absorption under the tongue enters systemic veins without passing through the liver first, which avoids first-pass metabolism that would remove much of an oral dose. Stomach acid is not the main reason for the route, and not all of the drug is destroyed that way. The tongue has no receptors specific to nitroglycerin. The route does not change kidney excretion, which depends on the drug and the kidney.",
    "id": 182
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "An 18-kg child has anaphylaxis. The order is epinephrine 0.01 mg/kg IM, and the vial is 1 mg/mL. What volume should be drawn up?",
    "options": {
      "A": "A volume of 0.018 mL, which is the dose moved one decimal place too far",
      "B": "A volume of 1.8 mL, which treats the dose as 1.8 mg for this child",
      "C": "A volume of 0.5 mL, which is the adult maximum single dose for anaphylaxis",
      "D": "A volume of 0.18 mL, which delivers 0.18 mg from the 1 mg per mL vial"
    },
    "answer": "D",
    "explanation": "The dose is 0.01 mg times 18 kg, which is 0.18 mg, and with a concentration of 1 mg per mL the volume is 0.18 mL. The smallest volume is a tenfold underdose from a decimal error. The volume of 1.8 mL is a tenfold overdose, which could be fatal. The volume of 0.5 mL is the adult maximum dose and exceeds what this child needs.",
    "id": 183
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A paramedic must infuse 500 mL of saline over 2 hours using tubing that delivers 15 drops per milliliter. About how many drops per minute are needed?",
    "options": {
      "A": "About 31 drops per minute, which would run the bag in 4 hours",
      "B": "About 63 drops per minute, which runs the bag in the 2 hours ordered",
      "C": "About 125 drops per minute, which would empty the bag in about 1 hour",
      "D": "About 250 drops per minute, which would empty the bag in about 30 minutes"
    },
    "answer": "B",
    "explanation": "Drops per minute equals 500 mL times 15 drops per mL divided by 120 minutes, which is 62.5, or about 63. The lowest rate would stretch the infusion to about 4 hours, which is double the ordered time. The next rate up would empty the bag in about 1 hour because it uses 60 minutes in place of 120. The highest rate would empty the bag in about 30 minutes.",
    "id": 184
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A patient takes a beta-blocker and has anaphylaxis. Which statement describes the likely finding and the correct approach?",
    "options": {
      "A": "Tachycardia will be exaggerated, so epinephrine is withheld entirely from this patient until a physician agrees",
      "B": "Heart rate will be unchanged by shock, so diphenhydramine alone is enough treatment for this patient",
      "C": "Blood pressure will rise sharply, so nitroglycerin should be given to lower it and ease the strain",
      "D": "Tachycardia may be absent, but epinephrine is still given and glucagon is considered"
    },
    "answer": "D",
    "explanation": "Beta-blockers block beta-1 receptors, so tachycardia may not appear and the response to epinephrine can be blunted, but epinephrine is still the first drug in anaphylaxis and glucagon can bypass the blocked receptors if the response is poor. Withholding epinephrine would be dangerous. Diphenhydramine does not treat shock. Hypertension is not expected in anaphylaxis, and nitroglycerin would worsen hypotension.",
    "id": 185
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A 24-year-old man is found with a respiratory rate of 4, pinpoint pupils and a pulse of 60 after a suspected opioid overdose. What is the best sequence of care?",
    "options": {
      "A": "Give naloxone 4 mg IV push at once, then begin ventilation after he wakes",
      "B": "Ventilate with a bag-valve-mask and oxygen, then titrate naloxone",
      "C": "Give oral activated charcoal first, then monitor his breathing for 30 minutes",
      "D": "Give flumazenil IV so that his breathing improves and he wakes up"
    },
    "answer": "B",
    "explanation": "Hypoxia from low breathing is the killer, so ventilation with oxygen comes first, then naloxone is titrated to adequate breathing, which avoids severe withdrawal and aspiration from a large dose. Giving a large dose before ventilation delays oxygen. Charcoal by mouth to a patient with a depressed airway risks aspiration. Flumazenil reverses benzodiazepines, not opioids, and can cause seizures.",
    "id": 186
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A 35-year-old woman is having a generalized seizure that has lasted 8 minutes, and she weighs 70 kg. There is no IV access. Which treatment is appropriate?",
    "options": {
      "A": "Midazolam 10 mg IM, the standard dose for an adult over 40 kg",
      "B": "Midazolam 2 mg IM, a light sedation dose given for anxiety only",
      "C": "Diphenhydramine 50 mg IM, an antihistamine given for allergic reactions",
      "D": "Ketorolac 30 mg IM, an anti-inflammatory drug given for pain control"
    },
    "answer": "A",
    "explanation": "Status epilepticus in an adult over 40 kg is treated with midazolam 10 mg IM, which works without IV access. A dose of 2 mg is a sedation dose and too low to stop the seizure. Diphenhydramine is an antihistamine with no role in stopping a seizure. Ketorolac is an anti-inflammatory pain drug and does nothing for a seizure.",
    "id": 187
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A paramedic starts a dopamine infusion at 5 mcg/kg/min for an 80 kg patient using a mix of 400 mg in 250 mL. At what rate in mL per hour should the pump run?",
    "options": {
      "A": "7.5 mL per hour, which delivers only 2.5 mcg/kg/min to the patient",
      "B": "30 mL per hour, which delivers about 10 mcg/kg/min to the patient",
      "C": "15 mL per hour, which delivers 5 mcg/kg/min to the patient",
      "D": "60 mL per hour, which delivers about 20 mcg/kg/min to the patient"
    },
    "answer": "C",
    "explanation": "The mix is 1,600 mcg per mL, and the dose is 5 times 80, or 400 mcg per minute, which is 24,000 mcg per hour, so the rate is 24,000 divided by 1,600, or 15 mL per hour. The lowest rate delivers only half of the ordered dose. The rate of 30 mL per hour doubles the dose to about 10 mcg/kg/min. The highest rate is four times too high and would give about 20 mcg/kg/min, which shifts the drug toward alpha effects.",
    "id": 188
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A paramedic draws up a drug and then notices the syringe has no label. A colleague says it is probably the right one. What should the paramedic do?",
    "options": {
      "A": "Give it quickly since time matters and the colleague is experienced",
      "B": "Discard it and prepare a new labeled dose after rechecking the order",
      "C": "Smell the syringe to identify the drug and then give the intended dose",
      "D": "Give half the usual dose to reduce the risk of harm from a wrong drug"
    },
    "answer": "B",
    "explanation": "An unlabeled syringe is never given, because the right drug cannot be verified, so it is discarded and a new dose is prepared with a label after checking the order and the vial. Giving it because of speed or a colleague's guess breaks the right drug check. Smelling the contents is not a safe test. Giving half does not make a wrong drug safe and still gives the wrong treatment.",
    "id": 189
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 19,
    "question": "A 65-year-old man with crushing chest pain has a blood pressure of 88 over 50 and took sildenafil two hours ago. Which statement about nitroglycerin is correct?",
    "options": {
      "A": "Give it, because chest pain is the main indication and pressure can be treated later",
      "B": "Give it, but reduce the dose to 0.2 mg in a patient of this age",
      "C": "Give it only by IV infusion since the sublingual form is unsafe",
      "D": "Withhold it, since low pressure and recent sildenafil risk dangerous hypotension"
    },
    "answer": "D",
    "explanation": "Nitroglycerin is withheld with a systolic pressure below 100 and with recent phosphodiesterase-5 inhibitor use, since both can cause severe hypotension. Giving it because of pain ignores the risk. A reduced dose does not remove the interaction. An infusion form is even harder to reverse and the same hazard remains, so the route is not the issue.",
    "id": 190
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 72-year-old man has right arm weakness and slurred speech that began 50 minutes ago. His glucose is 38 mg/dL. What is the most appropriate next step?",
    "options": {
      "A": "Give aspirin 324 mg chewed and prepare for rapid transport to a stroke center",
      "B": "Give high-flow oxygen by mask and lower his blood pressure with nitroglycerin",
      "C": "Withhold treatment until a CT scan has been completed at the hospital",
      "D": "Give dextrose, recheck glucose and findings, and continue to a stroke center"
    },
    "answer": "D",
    "explanation": "Hypoglycemia can mimic stroke and is quickly reversible, so dextrose is given and the findings are rechecked, while transport to a stroke center continues in case symptoms persist. Aspirin is not given in a prehospital stroke because a hemorrhage has not been excluded, and the glucose is untreated. Oxygen is not needed without hypoxia, and lowering pressure can extend a stroke. Withholding treatment ignores a treatable cause.",
    "id": 191
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 55-year-old woman woke up with left-sided weakness. She was last seen normal when she went to bed at 11:00 p.m., and it is now 6:00 a.m. What time is recorded as her last known well?",
    "options": {
      "A": "6:00 a.m., because that is when the symptoms were found by family",
      "B": "11:00 p.m., the last time she was known to be normal",
      "C": "The time of the 911 call, since that is when the clock begins",
      "D": "The midpoint of the night, since the exact onset is unknown"
    },
    "answer": "B",
    "explanation": "The last known well is the last time the patient was known to be free of symptoms, which for a wake-up stroke is the time she went to sleep. Using the time symptoms were found would make her appear to be inside a treatment window when she may not be. The time of the call is not a clinical onset. Using a midpoint is a guess that has no basis in stroke protocols.",
    "id": 192
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A patient has sudden arm weakness. The paramedic then finds that she cannot see to the right and cannot name common objects. Which prehospital tool does this match, and what does it suggest?",
    "options": {
      "A": "VAN, suggesting a large vessel occlusion and a thrombectomy center",
      "B": "The AVPU scale, suggesting that the patient is only responsive to voice",
      "C": "The Kernig sign, suggesting that the patient has meningitis",
      "D": "The orthostatic test, suggesting that the patient has volume depletion"
    },
    "answer": "A",
    "explanation": "VAN starts with weakness and then checks vision loss, aphasia and neglect, and any positive finding suggests a large vessel occlusion, which can benefit from clot retrieval. AVPU describes level of consciousness and does not test vision or naming. The Kernig sign is a meningeal sign checked with knee extension. The orthostatic test measures blood pressure change on standing and does not assess neurologic deficits.",
    "id": 193
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 30-year-old man has had a generalized tonic-clonic seizure for 7 minutes. He weighs 85 kg and has no IV access. Which treatment is correct?",
    "options": {
      "A": "Place a bite block in the mouth to protect his tongue",
      "B": "Give midazolam 2 mg IM and wait 20 minutes before repeating",
      "C": "Give midazolam 10 mg IM and monitor the airway",
      "D": "Give phenytoin 1 gram by rapid IM injection into the deltoid"
    },
    "answer": "C",
    "explanation": "A seizure past 5 minutes is status epilepticus, and midazolam 10 mg IM is the standard first-line dose for an adult over 40 kg without access, with airway monitoring afterward. Objects in the mouth injure teeth and the airway. The low dose of 2 mg is inadequate and the long wait harms the brain. Phenytoin is a second-line drug, not given rapidly IM, and not a first-line field treatment.",
    "id": 194
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 24-year-old woman, 34 weeks pregnant, has a seizure. Her blood pressure is 186 over 112, and she has swollen hands and face. What is the drug of choice?",
    "options": {
      "A": "Diazepam 10 mg IV as the first-line choice for any seizure",
      "B": "Magnesium sulfate 4 to 6 grams IV over 15 to 20 minutes",
      "C": "Labetalol 20 mg IV rapid push to treat the hypertension",
      "D": "Naloxone 2 mg IV for seizure from possible opioid use"
    },
    "answer": "B",
    "explanation": "Seizure with hypertension and swelling in late pregnancy is eclampsia, and magnesium sulfate is the drug of choice, given as a loading dose over 15 to 20 minutes. Diazepam can stop a seizure but is second line when magnesium is available. Labetalol treats the pressure but not the seizure risk. Naloxone treats opioid toxicity and has no role in eclampsia.",
    "id": 195
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 45-year-old man is confused with a breath odor of alcohol. His glucose is 52 mg/dL and he is malnourished. Which approach is best?",
    "options": {
      "A": "Give naloxone 2 mg IV because confusion from alcohol is an opioid effect",
      "B": "Give dextrose alone and attribute all of the confusion to alcohol intoxication",
      "C": "Transport with no treatment because alcohol explains the confusion fully and completely",
      "D": "Give dextrose, consider thiamine per protocol, and look for other causes"
    },
    "answer": "D",
    "explanation": "Hypoglycemia is a treatable cause of confusion and is corrected with dextrose, thiamine may be given to a malnourished patient to protect against Wernicke encephalopathy, and the search continues because alcohol does not exclude injury or infection. Naloxone treats opioids, not alcohol. Dextrose alone and blaming alcohol anchors on one cause. Transporting without treatment ignores the low glucose.",
    "id": 196
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 20-year-old college student has a fever, severe headache, neck stiffness and a rash of small purple spots that do not blanch. What should the crew do first for their own protection?",
    "options": {
      "A": "Apply a surgical mask and droplet precautions, then treat the patient",
      "B": "Wear only gloves, since the rash and illness are not airborne diseases",
      "C": "Delay transport until the rash has been identified by the hospital",
      "D": "Wear a surgical mask only after the patient has been intubated"
    },
    "answer": "A",
    "explanation": "Fever, neck stiffness and a non-blanching purpuric rash suggest meningococcal disease, which spreads by respiratory droplets, so the crew applies a surgical mask and droplet precautions and treats quickly. Gloves alone do not protect against droplets. Delaying transport risks death from septic shock. Waiting to mask until intubation leaves the crew exposed during the early assessment.",
    "id": 197
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 35-year-old man with a spinal cord injury at T4 has a blood pressure of 220 over 120, a pounding headache, flushed face, and a heart rate of 48. His urinary catheter bag is empty. What is the best first action?",
    "options": {
      "A": "Lay him flat and raise his legs to improve circulation to the brain",
      "B": "Give a 500 mL saline bolus to correct the low heart rate",
      "C": "Sit him upright, loosen tight clothing and check the catheter",
      "D": "Give atropine 1 mg IV to treat his slow heart rate"
    },
    "answer": "C",
    "explanation": "This is autonomic dysreflexia, a sympathetic surge triggered by a stimulus below the injury, so he is sat up to lower the pressure, tight items are loosened, and the trigger, often the bladder or catheter, is found and removed. Lying flat raises the pressure further. A fluid bolus worsens hypertension. Atropine would treat the slow rate but not the cause and can add to the hypertension.",
    "id": 198
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 60-year-old woman has a progressive headache that is worst in the morning, vomiting without nausea, and a new seizure. Her pupils are equal, and her blood pressure is 168 over 94. What does this suggest?",
    "options": {
      "A": "A tension headache that needs only simple pain relief at home and rest",
      "B": "A migraine that should be treated with a dark room and ondansetron alone",
      "C": "Carbon monoxide poisoning that will clear once she leaves the home today",
      "D": "A mass with raised intracranial pressure that needs imaging"
    },
    "answer": "D",
    "explanation": "A morning headache with vomiting and a new seizure points to raised intracranial pressure from a mass such as a tumor, which needs imaging and a neurosurgical center, with the head raised and ETCO2 kept at 35 to 45. A tension headache does not cause seizures or vomiting. Migraine is a diagnosis of exclusion after danger signs. Carbon monoxide would affect others at home and does not fit a progressive morning pattern.",
    "id": 199
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 20,
    "question": "A 17-year-old girl faints while standing in a hot church. She had warmth and tunnel vision first and woke within 30 seconds. Her 12-lead ECG is normal and her glucose is 96 mg/dL. What is the most likely cause?",
    "options": {
      "A": "Vasovagal syncope triggered by prolonged standing in heat",
      "B": "Cardiac arrhythmia from long QT syndrome that requires immediate pacing",
      "C": "A generalized seizure with a short postictal phase",
      "D": "A subarachnoid hemorrhage with transient loss of consciousness"
    },
    "answer": "A",
    "explanation": "A trigger of heat and standing, a prodrome of warmth and tunnel vision, a brief loss of consciousness and quick recovery with a normal ECG and glucose fit vasovagal syncope. Long QT would show an abnormal ECG and does not need pacing. A seizure usually has prolonged confusion and a lateral tongue bite. A subarachnoid hemorrhage would come with a severe headache, not a prodrome typical of a faint.",
    "id": 200
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A 24-year-old man with type 1 diabetes is found sweaty, shaking and confused after skipping lunch. He is awake, can swallow, and his glucose is 48 mg/dL. What is the best first treatment?",
    "options": {
      "A": "Intramuscular glucagon 1 mg, then wait 15 minutes for a response before anything else",
      "B": "A slow normal saline bolus of 500 mL to restore perfusion before feeding him",
      "C": "Oral glucose gel or juice providing 15 to 20 g, then recheck in 15 minutes",
      "D": "Dextrose 50 percent in water 25 g given rapidly through the largest available vein"
    },
    "answer": "C",
    "explanation": "An awake patient who swallows safely is best treated with oral carbohydrate, which is fast, safe and requires no vein. Glucagon is reserved for patients who cannot swallow and have no access, and it takes 10 to 15 minutes to act. Saline does not raise glucose and delays treatment of the actual problem. Dextrose 50 percent is an unnecessary and tissue-irritating step in a patient who can eat.",
    "id": 201
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A 16-year-old girl with a day of vomiting is drowsy with deep, rapid breathing. Glucose reads HI, heart rate is 130, blood pressure 90/56, end-tidal CO2 is 16 mmHg. Which finding best explains her breathing pattern?",
    "options": {
      "A": "Compensation for ketone acidosis by blowing off carbon dioxide, called Kussmaul respirations",
      "B": "Primary lung disease such as pneumonia causing hypoxia and a compensatory increase in breathing rate and depth",
      "C": "Anxiety and hyperventilation from pain, best treated by coaching her to slow her breathing down",
      "D": "Central nervous system injury producing an irregular pattern of breathing with long pauses between breaths"
    },
    "answer": "A",
    "explanation": "Deep rapid breathing with a very low end-tidal CO2 and a high glucose reflects the respiratory system blowing off carbon dioxide to offset ketoacidosis. Pneumonia would usually produce fever, cough and hypoxia without a markedly low CO2 and glucose of HI. Anxiety is a diagnosis of exclusion and coaching her to slow breathing would worsen acidosis. Neurologic injury produces irregular patterns with pauses, not a smooth, deep, sighing rhythm.",
    "id": 202
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A 68-year-old woman with long-term prednisone use vomited for two days and is now hypotensive at 74/40 and weak. She has taken no medication for 48 hours. Glucose is 54 mg/dL. Which treatment pairs best with fluid resuscitation?",
    "options": {
      "A": "Albuterol nebulizer 10 mg to correct the potassium shift she probably has",
      "B": "Furosemide 40 mg IV to remove the excess volume that dehydration has created",
      "C": "Aspirin 324 mg chewed because abdominal pain suggests an early cardiac event",
      "D": "Hydrocortisone 100 mg IV or IM along with dextrose for the low glucose"
    },
    "answer": "D",
    "explanation": "Abrupt stopping of long-term steroids in a stressed, vomiting patient suggests adrenal crisis, which needs stress-dose steroid and glucose. Albuterol shifts potassium and does not address shock from cortisol deficiency. Furosemide would worsen the existing volume depletion and hypotension. Aspirin has no role without ischemic cardiac signs and would add bleeding risk in a patient who may need a procedure.",
    "id": 203
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A dialysis patient who missed two sessions reports weakness. The monitor shows a heart rate of 44, absent P waves, a wide QRS and tall peaked T waves. What is the most appropriate first drug?",
    "options": {
      "A": "Atropine 1 mg IV push, repeated every 3 to 5 minutes until the heart rate improves",
      "B": "Calcium chloride 1 g IV given slowly to stabilize the myocardial membrane",
      "C": "Amiodarone 150 mg IV over 10 minutes for the wide-complex rhythm with the slow rate present",
      "D": "Lidocaine 1 mg/kg IV bolus because the complexes look like ventricular tachycardia on the monitor"
    },
    "answer": "B",
    "explanation": "The setting and ECG indicate hyperkalemia, and calcium immediately protects the heart from the potassium effect on the membrane. Atropine is unlikely to help a slow rhythm caused by potassium. Amiodarone can worsen conduction and is not intended for this problem. Lidocaine treats ventricular ectopy, not a wide slow rhythm caused by an electrolyte disorder, and could further depress conduction.",
    "id": 204
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "An 82-year-old nursing home resident with type 2 diabetes is stuporous after three days of poor intake. Glucose reads HI, skin is dry, breathing is slow and quiet, and lungs are clear. Which action best fits this presentation?",
    "options": {
      "A": "Withhold fluids because older patients with diabetes quickly develop pulmonary edema in the field",
      "B": "Give 20 units of rapid insulin subcutaneously to lower the glucose before transport",
      "C": "Place a nasal cannula and give nothing else because oxygen is the only priority",
      "D": "Give isotonic saline in 250 to 500 mL boluses with repeated lung reassessment"
    },
    "answer": "D",
    "explanation": "The picture of slow onset, extreme dehydration, high glucose and no acidotic breathing suggests hyperosmolar state, where fluid is the main field treatment given in measured boluses. Withholding fluid leaves a profound water deficit untreated. Insulin is not given in the field without medical direction and risks a rapid osmolar shift. Oxygen alone ignores the shock and dehydration.",
    "id": 205
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A 9-year-old boy with known diabetes is seizing and his glucose is 28 mg/dL. IV access has failed on two attempts. He weighs 28 kg. What is the best immediate treatment?",
    "options": {
      "A": "Glucagon 1 mg intramuscular now, then intraosseous dextrose if needed",
      "B": "Dextrose 50 percent 25 g intraosseous push, dosed the same as for an adult patient",
      "C": "Diazepam 5 mg rectally to stop the seizure before looking at the glucose level again",
      "D": "Oral juice by mouth once the seizure has stopped and he is calm and cooperative"
    },
    "answer": "A",
    "explanation": "A seizure from hypoglycemia is treated by raising glucose, and glucagon intramuscular is the fast option when no vein is available; intraosseous dextrose is the next step. Dextrose 50 percent is too concentrated for a child. A benzodiazepine does not correct the cause and can mask the neurologic picture. Oral juice is dangerous in a seizing or postictal child who cannot protect the airway.",
    "id": 206
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A paramedic gives calcium chloride for peaked T waves in a patient with suspected hyperkalemia. What does the calcium accomplish?",
    "options": {
      "A": "It lowers the serum potassium by forcing it into the cells within a few minutes",
      "B": "It stabilizes the cardiac cell membrane against the effect of the potassium",
      "C": "It removes potassium from the body by increasing urine output within a few minutes",
      "D": "It corrects the underlying acidosis that caused the potassium level to rise in the first place"
    },
    "answer": "B",
    "explanation": "Calcium raises the threshold potential of the myocardium and protects against arrhythmia, but it does not change the potassium level. Shifting potassium into cells is done by albuterol, insulin with dextrose and bicarbonate. Removal from the body requires diuresis, binders or dialysis, none of which calcium provides. Calcium has no meaningful effect on acid-base balance.",
    "id": 207
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A 35-year-old woman with Graves disease presents after a recent infection with a temperature of 104.5 F, heart rate 152 in atrial fibrillation, agitation and diarrhea. Which medication should be avoided?",
    "options": {
      "A": "Acetaminophen for fever control while cooling the patient with external methods and fluids",
      "B": "Normal saline to replace the fluid losses from fever, sweating and diarrhea over several days",
      "C": "Aspirin, because it displaces thyroid hormone from its binding proteins",
      "D": "Oxygen titrated to a saturation of 94 percent or higher to meet the high demand"
    },
    "answer": "C",
    "explanation": "Aspirin can raise free thyroid hormone by displacing it from carrier proteins and may worsen thyroid storm, so acetaminophen is the preferred antipyretic. Acetaminophen is safe for fever. Saline is appropriate to replace losses. Oxygen is reasonable support in a patient with a fast heart rate and increased metabolic demand.",
    "id": 208
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A 45-year-old man with alcohol use disorder, malnourished and confused, has a glucose of 38 mg/dL. IV access is in place. How should dextrose be given?",
    "options": {
      "A": "Thiamine 100 mg IV along with dextrose, without delaying the dextrose",
      "B": "Dextrose only, because thiamine has no role in the prehospital setting",
      "C": "Thiamine alone first, then dextrose only after a full 30 minute wait",
      "D": "Glucagon 1 mg intramuscular, since an IV route is not appropriate in alcoholics"
    },
    "answer": "A",
    "explanation": "Hypoglycemia must be treated at once, and thiamine given with or just before dextrose helps protect against Wernicke encephalopathy. Omitting thiamine misses a simple, safe protective step. Delaying dextrose for 30 minutes leaves the brain starved. Glucagon often fails because alcoholics have depleted liver glycogen, and a working IV makes dextrose the better choice.",
    "id": 209
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 21,
    "question": "A hypoglycemic patient on a long-acting sulfonylurea recovers fully with oral glucose and now wishes to refuse transport. Which statement best guides your decision?",
    "options": {
      "A": "Refusal is acceptable because the glucose is normal and all the symptoms have fully resolved",
      "B": "Any patient with diabetes who refuses should be transported under police authority against their will",
      "C": "Treat once more with glucagon 1 mg IM because the episode is very likely to repeat tonight",
      "D": "Recurrence is likely, so advise transport and involve medical control if he declines"
    },
    "answer": "D",
    "explanation": "Long-acting agents can cause hypoglycemia to return hours later, so a normal reading right now is reassuring but not enough. Accepting the refusal without discussion ignores that risk. Using law enforcement to force transport of a patient with capacity is inappropriate. Giving glucagon to a patient who is already normal is unnecessary and does not prevent relapse.",
    "id": 210
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 71-year-old man has sudden severe abdominal and back pain. Blood pressure is 80/44, heart rate 118, and a pulsatile mass is felt near the umbilicus. What is the best priority?",
    "options": {
      "A": "Give full-volume crystalloid until the systolic pressure reaches a normal value of 120 mmHg before moving",
      "B": "Transport rapidly to a vascular surgery center, keeping fluids limited to a systolic near 90",
      "C": "Palpate the mass repeatedly and deeply to document its size and pulsation before leaving the scene",
      "D": "Give ketorolac 30 mg IM for pain relief, then reassess him after arrival at the emergency department"
    },
    "answer": "B",
    "explanation": "The picture suggests a ruptured abdominal aortic aneurysm, where definitive repair is the only cure, so speed to a vascular center and cautious fluid targeting are key. Pushing pressure to a normal level can dislodge a clot and increase bleeding. Repeated palpation risks further rupture and delays care. Ketorolac is a nonsteroidal drug that impairs clotting and kidney function and is wrong in a hypotensive bleeding patient.",
    "id": 211
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 19-year-old man wakes at night with sudden severe left testicular pain and vomiting. The testicle is high, swollen and tender, and the cremasteric reflex is absent. Which statement is correct?",
    "options": {
      "A": "Observation at home with ice is acceptable, since most cases resolve on their own within a day",
      "B": "A urine dipstick must be completed first to decide which hospital he should be taken to",
      "C": "Torsion is likely and time-critical, so transport promptly; salvage is best within 6 hours",
      "D": "Manual detorsion at the scene should be attempted for as long as it takes to succeed"
    },
    "answer": "C",
    "explanation": "Sudden pain, a high swollen testicle and an absent cremasteric reflex indicate torsion, and blood flow must be restored quickly because the chance of saving the testicle falls after about 6 hours. Waiting at home risks losing the organ. A urine test cannot be allowed to delay care. Field detorsion is not a standard prehospital procedure and could delay transport or twist the cord further.",
    "id": 212
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 7-year-old child with sickle cell disease has a temperature of 102.4 F (39.1 C), cough and an oxygen saturation of 89 percent. What should the paramedic suspect and do?",
    "options": {
      "A": "A minor viral illness, to be managed with acetaminophen and observation at home by the family",
      "B": "A vaso-occlusive pain crisis only, to be treated with rapid 40 mL/kg fluid boluses in the field",
      "C": "Dehydration alone, to be corrected by oral sips of juice and rest on the way to the hospital",
      "D": "Acute chest syndrome or sepsis, so give oxygen, support breathing and transport promptly"
    },
    "answer": "D",
    "explanation": "Fever with a low oxygen saturation in a child with sickle cell disease signals acute chest syndrome or sepsis, which can kill, so oxygen and early hospital care are essential. Calling it a minor viral illness ignores the risk from a damaged spleen. Large fluid boluses risk pulmonary edema in acute chest syndrome. Oral sips do not treat hypoxia or infection.",
    "id": 213
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 52-year-old man with cirrhosis vomits a large amount of bright red blood and becomes pale. Heart rate is 130 and blood pressure 78/40. Which action is most appropriate?",
    "options": {
      "A": "Protect the airway with suction, place two large-bore IV lines, and give measured crystalloid",
      "B": "Insert a nasogastric tube and lavage the stomach with cold saline until the return runs clear of blood",
      "C": "Give tranexamic acid 1 g IV as the primary treatment for bleeding from esophageal varices",
      "D": "Give an oral antacid and have him sit upright at home until his symptoms settle down"
    },
    "answer": "A",
    "explanation": "Variceal hemorrhage is a life threat where airway protection and resuscitation come first, followed by rapid transport for endoscopy and transfusion. A nasogastric tube is not a field procedure and could provoke bleeding. Tranexamic acid has not shown benefit in GI bleeding and may cause clots. An oral antacid does nothing for a massive bleed and the patient cannot safely take anything by mouth.",
    "id": 214
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 65-year-old woman on hemodialysis has dyspnea and crackles after missing a session. Blood pressure is 176/98 and the ECG shows tall peaked T waves. Which finding must be protected?",
    "options": {
      "A": "The central line in the chest, which should be saved for rapid large fluid boluses",
      "B": "The ankle vein, which should always be avoided because dialysis has damaged it",
      "C": "The arm with the fistula, where no cuff, IV or tourniquet should go",
      "D": "The left foot, which should be used as the only site for blood pressure checks"
    },
    "answer": "C",
    "explanation": "The arteriovenous fistula is the patient's lifeline for dialysis, and pressure or punctures can clot it, so it should be left alone. Large fluid boluses are wrong in a fluid-overloaded patient and a dialysis catheter should be used only per protocol. There is no rule against ankle veins because of dialysis. The blood pressure can be taken on any arm other than the fistula arm, not only the foot.",
    "id": 215
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "An adult presents with nausea, vomiting and a known history of long QT syndrome. Which approach to antiemetic therapy is best?",
    "options": {
      "A": "Give 4 mg ondansetron IV at once, without any further consideration of the cardiac rhythm",
      "B": "Use caution with QT-prolonging drugs, check the ECG, hydrate and consult medical control",
      "C": "Give promethazine 50 mg deep IM because it is considered the safest option available",
      "D": "Withhold all fluids and drugs and observe the patient quietly until the vomiting stops"
    },
    "answer": "B",
    "explanation": "Ondansetron and several other antiemetics prolong QT and can cause torsades de pointes, so caution, an ECG, hydration and medical direction are prudent. Giving the drug without thought ignores a known risk. Promethazine at that dose can cause sedation, hypotension and tissue injury and is not the safest. Refusing fluids leaves dehydration and electrolyte loss untreated.",
    "id": 216
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 28-year-old woman with sudden lower abdominal pain, light-headedness and a late period has a blood pressure of 84/52 and heart rate of 126. What is the most likely cause?",
    "options": {
      "A": "Ruptured ectopic pregnancy causing internal hemorrhage into the abdomen",
      "B": "Uncomplicated urinary tract infection that needs only oral antibiotics and fluids at home",
      "C": "Constipation from a low-fiber diet leading to a vagal reaction and fainting",
      "D": "Biliary colic after a fatty meal that typically responds to rest and bland food"
    },
    "answer": "A",
    "explanation": "A woman of childbearing age with a missed period, abdominal pain and shock has a ruptured ectopic pregnancy until proven otherwise, a cause of hemorrhage that requires immediate surgery. A simple urinary infection does not cause shock. Constipation does not produce hypotension and tachycardia of this degree. Biliary colic produces right upper pain and does not cause shock.",
    "id": 217
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 40-year-old man with a kidney stone has severe flank pain, a temperature of 102 F (38.9 C) and a heart rate of 112. Which statement is most accurate?",
    "options": {
      "A": "A stone with fever is routine, so oral pain medicine at home is sufficient for him",
      "B": "Fever means the pain is musculoskeletal, so he should take ibuprofen and rest at home for a day",
      "C": "An infected, blocked kidney risks sepsis, so transport urgently with fluids and analgesia",
      "D": "A stone with fever is unusual and should be ignored in favor of cardiac causes first"
    },
    "answer": "C",
    "explanation": "A stone that blocks the ureter with infection behind it can rapidly produce sepsis and needs urgent drainage in the hospital. Treating it as routine ignores that risk. Fever is not a feature of muscle strain. Stone pain with fever is well recognized, not unusual, and cardiac causes are not the leading concern here.",
    "id": 218
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 34-year-old man with hemophilia A slipped on ice and struck his head. He is alert and says he feels fine. What is the best decision?",
    "options": {
      "A": "Release him after a quick headache check, since he is awake, walking and feels fine",
      "B": "Treat as a high-risk head injury, transport, and bring his factor concentrate along",
      "C": "Give an intramuscular injection of pain medicine before he is moved to the stretcher",
      "D": "Wait one hour at home and call back if he develops any new symptoms"
    },
    "answer": "B",
    "explanation": "In hemophilia even minor head trauma can cause a delayed intracranial bleed, so early transport and factor replacement are necessary. Releasing him because he looks well is the classic error. Intramuscular injections can cause large muscle hematomas in these patients. Waiting at home delays treatment that must be given before bleeding is visible.",
    "id": 219
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 22,
    "question": "A 76-year-old man with abdominal pain lasting 6 hours has a soft abdomen on exam but severe, unrelenting pain. He has atrial fibrillation and takes no anticoagulant. Which diagnosis fits best?",
    "options": {
      "A": "Gastroenteritis, which is expected to resolve without any hospital visit or specific treatment",
      "B": "Simple muscle strain from lifting, which is best treated with heat and rest at home",
      "C": "Constipation, which should be treated with an enema given in the home before transport",
      "D": "Acute mesenteric ischemia, shown by pain out of proportion to the exam"
    },
    "answer": "D",
    "explanation": "Atrial fibrillation without anticoagulation can send an embolus to the mesenteric artery, causing gut ischemia with severe pain but few exam findings, a time-critical surgical emergency. Gastroenteritis usually has diarrhea and does not produce this severity of pain. Muscle strain is reproduced by movement and not described here. An enema would be inappropriate in a patient who may have a dead bowel.",
    "id": 220
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A 29-year-old woman develops hives, lip swelling, wheezing and a blood pressure of 82/50 within 10 minutes of eating shrimp. What is the first medication to give?",
    "options": {
      "A": "Diphenhydramine 50 mg IV push, then reassess her breathing in 10 minutes",
      "B": "Albuterol 5 mg by nebulizer, then repeat if wheezing persists afterward",
      "C": "Epinephrine 0.3 to 0.5 mg intramuscular into the mid-outer thigh",
      "D": "Methylprednisolone 125 mg IV, which acts quickly to reverse the shock"
    },
    "answer": "C",
    "explanation": "The combination of skin signs, wheezing and low blood pressure after a likely allergen is anaphylaxis, and intramuscular epinephrine is first-line and life saving. An antihistamine relieves itching but does not treat airway swelling or shock. Albuterol helps only the bronchospasm and leaves shock untreated. A corticosteroid takes hours to act and is a late adjunct, not a rescue drug.",
    "id": 221
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A paramedic suspects measles in a child who has fever, cough, red eyes and a face-first rash. Which protective measure is most appropriate for the crew?",
    "options": {
      "A": "A fitted N95 respirator, with a surgical mask placed on the patient",
      "B": "Contact gown and gloves only, because the rash is on the skin surface of the child",
      "C": "A standard surgical mask for the crew and no further isolation measures are needed",
      "D": "No protection at all if the crew has already had a cold at some point this year"
    },
    "answer": "A",
    "explanation": "Measles spreads through the air and can linger in a space, so an airborne precaution with a fitted respirator is required, and a mask on the patient reduces spread. Gown and gloves address contact spread but not airborne virus. A surgical mask does not filter small airborne particles. A past cold gives no immunity to measles, and immunity is determined by vaccination or prior disease.",
    "id": 222
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A 66-year-old man has pneumonia, a temperature of 101.8 F (38.8 C), blood pressure 84/46, respiratory rate 26 and confusion. After 1 L of saline his pressure is still 88/50. What is the best next step?",
    "options": {
      "A": "Stop all fluids and place him flat for the remainder of the transport to the hospital",
      "B": "Give furosemide 40 mg IV to prevent fluid from building up in his already wet lungs",
      "C": "Cool him with ice packs until his temperature falls below 98 F before any other treatment",
      "D": "Continue measured fluid toward 30 mL/kg and consider a vasopressor per protocol"
    },
    "answer": "D",
    "explanation": "Persistent hypotension after an initial liter indicates septic shock, so the standard is to continue fluid to about 30 mL/kg with repeated reassessment and start a vasopressor if pressure still fails. Stopping fluid leaves shock untreated. Furosemide would remove volume from a patient who is already underfilled. Aggressive ice cooling causes shivering and increased oxygen use without treating the shock.",
    "id": 223
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A paramedic suffers a needlestick from a used catheter after treating a patient. What should be done first?",
    "options": {
      "A": "Wait until the end of the shift and then decide whether the injury needs to be reported",
      "B": "Wash with soap and water, let it bleed, and notify the supervisor right away",
      "C": "Squeeze the wound as hard as possible and apply bleach to kill any virus present",
      "D": "Apply a bandage and keep working on the call because the risk of infection is very small"
    },
    "answer": "B",
    "explanation": "Immediate washing, no harsh agents, and prompt reporting begin the exposure workup, since prophylaxis depends on time. Waiting until the end of the shift may miss the window of 2 hours for starting HIV prophylaxis. Squeezing and bleach damage tissue and do not reduce infection. Ignoring the injury delays testing and treatment even if the risk is low.",
    "id": 224
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A 4-year-old child with fever has lethargy, a heart rate of 170, cool mottled skin and a capillary refill of 5 seconds. Blood pressure is 82/50. What is the best initial fluid treatment?",
    "options": {
      "A": "Normal saline 10 to 20 mL/kg bolus, with reassessment after each one",
      "B": "Normal saline 60 mL/kg given as one fast bolus without pause",
      "C": "Oral rehydration solution by spoon, given slowly over 30 minutes",
      "D": "No fluid, because blood pressure is within the normal range for a child"
    },
    "answer": "A",
    "explanation": "Pediatric septic shock is treated with isotonic boluses of 10 to 20 mL/kg and reassessment, repeated up to the protocol limit. A single 60 mL/kg bolus risks pulmonary edema and gives no chance to reassess. Oral fluids are too slow and unsafe in a lethargic child. The mottled skin, delayed refill and tachycardia show shock even if the pressure is within the lower limit for age.",
    "id": 225
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A 52-year-old man taking lisinopril has a swollen tongue and lips and a muffled voice. He has no hives or wheeze. Which statement best describes his condition?",
    "options": {
      "A": "Likely allergic anaphylaxis from food, which should always respond quickly to antihistamines alone",
      "B": "A panic attack, which should be treated with a benzodiazepine and verbal reassurance only",
      "C": "Probable bronchospasm that will resolve with nebulized albuterol given in the usual dose",
      "D": "Possible bradykinin angioedema, so the airway is the priority and epinephrine may not help"
    },
    "answer": "D",
    "explanation": "Swelling without hives in a patient on an ACE inhibitor suggests bradykinin-mediated angioedema, which can close the airway and often fails to respond to usual allergy drugs. Food anaphylaxis does not match the history and antihistamines are unreliable. A benzodiazepine could depress breathing in an airway at risk. Albuterol treats the lower airway, not swelling of the tongue and throat.",
    "id": 226
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A paramedic is called to a student with fever, severe headache, neck stiffness and a rash of small purple spots that do not blanch. Which action is most important?",
    "options": {
      "A": "Put a surgical mask on the patient, use droplet precautions, treat for sepsis and call ahead",
      "B": "Treat only the headache with an oral analgesic and refer him to a clinic the next day",
      "C": "Assume a minor viral rash, transport without a mask and without notifying the hospital in advance",
      "D": "Apply cold packs to the rash and wait to see whether it fades before deciding on care"
    },
    "answer": "A",
    "explanation": "Fever with a petechial rash and meningeal signs suggests meningococcal disease, a rapidly fatal sepsis that spreads by droplets, so droplet precautions, sepsis care and early notification are needed. Treating only the headache misses the life threat. Calling it a viral rash and skipping a mask exposes the crew. Cold packs do not treat the cause and waiting wastes time.",
    "id": 227
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A patient with anaphylaxis has a blood pressure of 78/44 after two doses of intramuscular epinephrine and a 2 L saline bolus. He takes metoprolol. Which drug may help?",
    "options": {
      "A": "Atropine 1 mg IV, since beta blockers commonly cause slow heart rates that need correcting",
      "B": "Glucagon 1 to 5 mg IV over 5 minutes, because beta blockade can blunt epinephrine",
      "C": "Sodium bicarbonate 50 mEq IV to correct the acidosis that is expected in anaphylaxis",
      "D": "Lidocaine 100 mg IV to prevent arrhythmias that may be caused by the epinephrine"
    },
    "answer": "B",
    "explanation": "Patients on beta blockers can be resistant to epinephrine, and glucagon increases heart rate and contractility by a pathway that bypasses the blocked receptor. Atropine treats slow rate but not the vascular collapse. Bicarbonate is not a first-line drug for anaphylaxis. Lidocaine would not reverse shock and could worsen hypotension.",
    "id": 228
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A paramedic has just transported a patient with Clostridioides difficile diarrhea. Which hand hygiene method is best afterward?",
    "options": {
      "A": "Alcohol hand rub alone, because it kills every organism, including spores, within seconds",
      "B": "Rinsing with water only, since soap removes protective oils from the skin of the hands",
      "C": "Wiping the hands with a dry towel, because moisture is thought to spread the spores",
      "D": "Washing with soap and water, because alcohol does not kill the spores"
    },
    "answer": "D",
    "explanation": "Clostridioides difficile forms spores that alcohol does not destroy, so mechanical washing with soap and water is needed to remove them. Alcohol alone leaves spores on the hands. Water without soap does not lift spores well. A dry towel does not remove or kill spores and is not a hygiene method.",
    "id": 229
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 23,
    "question": "A 22-year-old with a known peanut allergy has improved after 0.3 mg epinephrine, but 20 minutes later his wheeze and hives return. His pressure is 100/60. What should the paramedic do?",
    "options": {
      "A": "Wait for the symptoms to resolve on their own without giving any further treatment",
      "B": "Give diphenhydramine alone, because the first dose of epinephrine was already enough",
      "C": "Repeat epinephrine 0.3 to 0.5 mg IM and keep transporting for observation",
      "D": "Release him at the scene because his blood pressure is back in the normal range"
    },
    "answer": "C",
    "explanation": "Recurrent symptoms after an initial improvement call for another dose of epinephrine, repeated every 5 to 15 minutes as needed, and monitoring in the emergency department because of biphasic reactions. Waiting leaves a dangerous recurrence untreated. An antihistamine alone does not reverse airway or circulatory effects. A normal pressure at one moment does not make release safe.",
    "id": 230
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A 30-year-old man is found unresponsive with a respiratory rate of 4, pinpoint pupils and an oxygen saturation of 78 percent. What should the paramedic do first?",
    "options": {
      "A": "Give naloxone 4 mg intranasal and wait for his breathing to improve on its own",
      "B": "Place a nasal cannula at 4 L/min and recheck his saturation",
      "C": "Give activated charcoal 50 g by mouth to remove the unabsorbed drug",
      "D": "Open the airway, ventilate with a bag-mask and oxygen, then give naloxone"
    },
    "answer": "D",
    "explanation": "The patient is dying of hypoxia from respiratory depression, so airway control and ventilation with oxygen come first, and naloxone follows to restore spontaneous breathing. Giving naloxone alone and waiting leaves him hypoxic and risks cardiac arrest. A nasal cannula cannot deliver oxygen to a patient who is barely breathing. Charcoal by mouth in an unresponsive patient risks aspiration.",
    "id": 231
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A 45-year-old woman with a house fire exposure has soot around the nose, a Glasgow Coma Scale score of 8, a blood pressure of 78/40 and an oxygen saturation of 99 percent. What drug should be considered along with 100 percent oxygen?",
    "options": {
      "A": "Atropine 2 mg IV for the slow heart rate that is expected after smoke exposure",
      "B": "Hydroxocobalamin 5 g IV over 15 minutes for suspected cyanide poisoning",
      "C": "Sodium bicarbonate 50 mEq IV to treat the high carbon dioxide level in the blood",
      "D": "Naloxone 2 mg IV because of the decreased level of consciousness she shows now"
    },
    "answer": "B",
    "explanation": "Smoke inhalation with coma and hypotension suggests cyanide poisoning, for which hydroxocobalamin is the antidote. The normal saturation can be misleading because carbon monoxide gives a false reading. Atropine treats a cholinergic toxidrome, which is not described. Bicarbonate does not treat cyanide, and naloxone reverses opioids, not smoke toxins.",
    "id": 232
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A 28-year-old woman took a handful of her father's amitriptyline. She is drowsy, hot and dry, with a heart rate of 130 and a QRS of 140 milliseconds. Which treatment is most appropriate?",
    "options": {
      "A": "Sodium bicarbonate 1 to 2 mEq/kg IV push for the wide QRS",
      "B": "Amiodarone 150 mg IV over 10 minutes for the wide-complex tachycardia",
      "C": "Flumazenil 0.2 mg IV to reverse any sedative component",
      "D": "Physostigmine 2 mg IV to reverse the anticholinergic signs"
    },
    "answer": "A",
    "explanation": "A wide QRS from tricyclic sodium channel blockade is treated with sodium bicarbonate, which narrows the complex and reduces arrhythmia risk. Amiodarone can worsen conduction delay and hypotension. Flumazenil can trigger seizures and has no role here. Physostigmine can cause seizures and asystole in a tricyclic overdose and is avoided.",
    "id": 233
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A farm worker has drooling, tearing, pinpoint pupils, wheezing, muscle twitching and a heart rate of 48 after spraying pesticide. Which treatment is correct?",
    "options": {
      "A": "Albuterol 2.5 mg by nebulizer, repeated every 20 minutes until the wheezing has stopped",
      "B": "Atropine 1 mg IV given only once, because the heart rate is already slow",
      "C": "Atropine 2 to 4 mg IV, doubled every 3 to 5 minutes until chest secretions dry",
      "D": "Succinylcholine for rapid sequence intubation, then no further drugs are needed afterward"
    },
    "answer": "C",
    "explanation": "The picture is organophosphate poisoning, where the endpoint of atropine is dry lungs, so large and repeated doses are needed despite the slow heart rate. Albuterol cannot dry secretions or treat the cause. A single 1 mg dose is inadequate and the heart rate is not the endpoint. Succinylcholine is prolonged by cholinesterase inhibition and is avoided.",
    "id": 234
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A family of four is found with headache, nausea and dizziness in a closed house during a winter storm. A portable generator is running in the garage. Pulse oximetry reads 98 percent in all. What is the best interpretation?",
    "options": {
      "A": "The normal oximetry rules out serious poisoning, so no oxygen is needed for the family",
      "B": "Carbon monoxide is likely, so give 100 percent oxygen despite the normal oximetry",
      "C": "Viral gastroenteritis is likely, so give oral fluids and advise rest at home",
      "D": "Food poisoning is likely, so give activated charcoal to all four members of the family"
    },
    "answer": "B",
    "explanation": "A group with flu-like symptoms near a generator suggests carbon monoxide, and a standard pulse oximeter reads carboxyhemoglobin as oxyhemoglobin, so the normal number is falsely reassuring. Dismissing the poisoning would leave them untreated. Gastroenteritis does not explain a shared exposure to exhaust. Charcoal does not bind carbon monoxide and food is not the source.",
    "id": 235
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A 19-year-old who ate pills at a party is agitated, with a temperature of 104.6 F (40.3 C), heart rate 160, blood pressure 190/112, dilated pupils and sweating. What is the first-line drug?",
    "options": {
      "A": "Propranolol 1 mg IV to slow the heart rate and bring his blood pressure down",
      "B": "Haloperidol 5 mg IM alone, because the picture is psychosis rather than a toxic state",
      "C": "Acetaminophen 1 g by mouth to lower his fever, given with a sip of water",
      "D": "A benzodiazepine such as midazolam, with active cooling and IV fluids"
    },
    "answer": "D",
    "explanation": "The findings fit a sympathomimetic toxidrome, and benzodiazepines are the first-line treatment for agitation, seizures, hypertension and tachycardia, with cooling for hyperthermia. Beta blockers can cause unopposed alpha stimulation in stimulant toxicity. Haloperidol alone can lower the seizure threshold and worsen temperature regulation. Acetaminophen does not work for this type of hyperthermia and he cannot safely swallow.",
    "id": 236
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A 55-year-old man with chronic heavy alcohol use stopped drinking 3 days ago. He is hallucinating, shaking and sweaty, with a temperature of 101.5 F, heart rate 124 and blood pressure 168/96. What is the best treatment?",
    "options": {
      "A": "Haloperidol 10 mg IM alone to control his hallucinations and the agitation he shows",
      "B": "Withhold all medication and use restraints until he calms down on his own",
      "C": "Diazepam 5 to 10 mg IV titrated to calm, with fluids and thiamine",
      "D": "Naloxone 2 mg IV because he might also have opioid toxicity contributing to this state"
    },
    "answer": "C",
    "explanation": "This is delirium tremens, a life-threatening withdrawal that responds to benzodiazepines, with supportive care and thiamine. Haloperidol alone can reduce the seizure threshold and does not treat the cause. Restraint without treatment worsens agitation and hyperthermia. Naloxone has no role without opioid signs.",
    "id": 237
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A paramedic gives naloxone to a patient who then wakes up and wants to leave. He used a long-acting opioid. Why is transport still advised?",
    "options": {
      "A": "Naloxone wears off within 30 to 90 minutes and breathing can fail again",
      "B": "Naloxone causes permanent kidney damage in most patients and needs a hospital check",
      "C": "The patient has no legal right to refuse at any point after an overdose has occurred",
      "D": "Naloxone always triggers cardiac arrest within the first hour after it has been given"
    },
    "answer": "A",
    "explanation": "The duration of naloxone is shorter than that of many opioids, so respiratory depression can return after the antidote fades, and monitoring is needed. Naloxone does not damage the kidneys. A patient with capacity can refuse after proper counseling and documentation. Cardiac arrest is not an expected result of naloxone, though withdrawal and pulmonary edema can occur.",
    "id": 238
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A 3-year-old child swallowed an unknown number of grandmother's pills, one of which was verapamil. The child is alert with a heart rate of 70 and a blood pressure of 76/40. What should the crew do?",
    "options": {
      "A": "Observe at home because the child is alert and the heart rate looks normal for her age",
      "B": "Treat as a dangerous ingestion, monitor closely and transport for hospital care",
      "C": "Induce vomiting with syrup of ipecac to remove the tablets before leaving the home",
      "D": "Give an adult dose of activated charcoal and release the child once it is finished"
    },
    "answer": "B",
    "explanation": "Calcium channel blockers can cause delayed, severe bradycardia and shock in young children from very few tablets, and the pressure is already low, so monitoring and transport are needed. Observation at home risks deterioration. Ipecac is no longer recommended. A discharge after charcoal ignores the delayed effects and an adult dose is wrong for a child.",
    "id": 239
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 24,
    "question": "A 35-year-old woman took 40 extra-strength acetaminophen tablets 3 hours ago and feels fine. Which statement is correct?",
    "options": {
      "A": "She needs no treatment now because she has no symptoms at this early stage after the ingestion",
      "B": "She should be observed at home and checked again by a clinic in a week",
      "C": "She needs hospital testing because liver injury is delayed and N-acetylcysteine treats it",
      "D": "She needs sodium bicarbonate in the field to prevent the liver damage that may follow"
    },
    "answer": "C",
    "explanation": "Acetaminophen overdose produces few symptoms for the first day while the liver is being damaged, and N-acetylcysteine is most effective when started early, so she needs hospital evaluation now. Having no symptoms does not mean safety. A week of waiting would allow liver failure to develop. Sodium bicarbonate does not protect the liver from this toxin.",
    "id": 240
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "A 24-year-old man is pacing, shouting and clenching his fists in a small apartment. He blocks the doorway and a knife is on a nearby table. What should the paramedic do first?",
    "options": {
      "A": "Move forward and take the knife off the table to remove the danger he poses",
      "B": "Retreat to safety, call law enforcement and wait before engaging him",
      "C": "Order him loudly to sit down and put his hands on top of his head",
      "D": "Apply soft restraints immediately before he can move closer to the table with the knife"
    },
    "answer": "B",
    "explanation": "A possible weapon, an escalating patient and a blocked exit make the scene unsafe, so the crew should withdraw, ask for police support and approach only when it is controlled. Walking toward the table puts the paramedic within reach of the patient and the knife. Loud commands tend to escalate agitation. Restraining before the scene is secured risks injury to the crew.",
    "id": 241
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "An 81-year-old woman with mild dementia, usually calm, became confused and combative over the last day. She has a temperature of 100.9 F and foul-smelling urine. What is the most likely explanation?",
    "options": {
      "A": "A normal progression of dementia that needs no further workup or medical evaluation today",
      "B": "Willful misbehavior that should be controlled with firm physical restraint by the crew",
      "C": "A primary psychotic disorder that appeared for the first time at age 81",
      "D": "Delirium from an infection, which needs a medical evaluation"
    },
    "answer": "D",
    "explanation": "A sudden change over a day with fever and signs of urinary infection in a patient with dementia points to delirium from infection, which is a medical emergency. Dementia progresses over months, not hours. Behavior from delirium is not willful and restraint worsens it. A new primary psychosis at that age is very unlikely and a medical cause must be excluded first.",
    "id": 242
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "A paramedic is talking with a 17-year-old who says she wants to die. Which approach is best?",
    "options": {
      "A": "Ask directly about suicide, plan, means and intent in a calm, private place",
      "B": "Avoid mentioning suicide so that the idea is not planted in her mind by the crew",
      "C": "Tell her that everything will be fine and that she does not need to worry",
      "D": "Leave her alone for a few minutes so she can compose herself before you talk"
    },
    "answer": "A",
    "explanation": "Asking directly does not increase risk and gives the information needed to judge danger and make a plan. Avoiding the subject leaves risk unassessed. False reassurance dismisses her feelings and may end the conversation. Leaving a suicidal patient alone, even briefly, can allow an attempt.",
    "id": 243
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "A man in custody has been struggling prone with an officer on his back. He suddenly becomes quiet and limp. What is the best action?",
    "options": {
      "A": "Allow him to rest, because the struggle has finally ended and he appears to be exhausted",
      "B": "Wait until the handcuffs have been removed before you check anything about him",
      "C": "Remove weight, turn him supine, check breathing and pulse, and resuscitate if needed",
      "D": "Give a second dose of sedative to be sure that he stays calm for the transport"
    },
    "answer": "C",
    "explanation": "Sudden quiet after a prone restraint struggle may signal respiratory or cardiac arrest from positional asphyxia, so the weight must be removed and breathing and pulse checked at once. Assuming rest ignores the danger. Waiting for the handcuffs delays life-saving care. More sedative would further depress breathing in a patient who may already be dying.",
    "id": 244
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "Which statement about the term used for severe agitation with hyperthermia is most accurate today?",
    "options": {
      "A": "Hyperactive delirium with severe agitation is preferred over the withdrawn older term",
      "B": "The term excited delirium is a validated diagnosis that should always be used in reports",
      "C": "All patients with severe agitation have schizophrenia and need antipsychotic drugs only",
      "D": "The condition is harmless in most patients and resolves without any treatment at all"
    },
    "answer": "A",
    "explanation": "Major organizations stopped endorsing the older term because it was not a validated diagnosis, and the preferred description focuses on the clinical findings and causes. Calling the old term a validated diagnosis is incorrect. Severe agitation often arises from stimulants, withdrawal or medical illness, not just schizophrenia. The syndrome can lead to sudden death and needs urgent treatment.",
    "id": 245
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "A 40-year-old patient with severe agitation after methamphetamine has been sedated with ketamine and is now quiet. Which monitoring is most important?",
    "options": {
      "A": "Blood pressure only, since breathing is rarely affected after a ketamine dose is given",
      "B": "Temperature taken once at the door of the emergency department on arrival there",
      "C": "A single set of vital signs recorded at the very end of the transport",
      "D": "Continuous pulse oximetry and capnography, ECG and frequent vital signs"
    },
    "answer": "D",
    "explanation": "Sedation can slow breathing and stimulant toxicity can cause arrhythmia and hyperthermia, so continuous oxygen, ventilation and ECG monitoring with frequent vital signs are needed. Blood pressure alone misses hypoventilation. A single temperature at the door delays recognition of hyperthermia. One set of vitals at the end of transport leaves long gaps in which the patient can deteriorate.",
    "id": 246
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "A paramedic wants to give intramuscular olanzapine to an agitated patient who has already received midazolam IM 10 minutes ago. What is the concern?",
    "options": {
      "A": "Olanzapine has no effect on agitation in any patient and so should never be used at all",
      "B": "Midazolam completely blocks the action of olanzapine, so it would simply not work",
      "C": "The combination causes only mild stomach upset that is not important to the crew",
      "D": "Olanzapine plus a parenteral benzodiazepine raises the risk of respiratory depression"
    },
    "answer": "D",
    "explanation": "Giving IM olanzapine close to a parenteral benzodiazepine has been linked to excessive sedation and respiratory depression, so it is generally avoided. Olanzapine does treat agitation. The two drugs do not cancel each other. The danger is breathing compromise, not minor gastrointestinal symptoms.",
    "id": 247
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "A patient is combative and a paramedic must decide about physical restraint. Which practice is correct?",
    "options": {
      "A": "Place the patient prone with weight on the back to control the arms and shoulders",
      "B": "Use enough trained staff, avoid the prone position, and monitor continuously",
      "C": "Use a hogtie position, since it controls the arms and legs together very effectively",
      "D": "Leave the patient alone in the ambulance once restrained so that conflict is avoided"
    },
    "answer": "B",
    "explanation": "Safe restraint uses enough trained people, a supine or side position, protection of the airway and constant monitoring because deaths have occurred from breathing impairment. Prone restraint with weight on the back risks positional asphyxia. A hogtie is prohibited because it restricts breathing and has been linked to deaths. Leaving a restrained patient alone prevents recognition of respiratory problems.",
    "id": 248
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "A 55-year-old woman refuses transport after a suicide attempt by pills, saying she is fine now. She has a note at home and a plan to try again. What is the best action?",
    "options": {
      "A": "Accept the refusal because competent adults may refuse care in every possible situation",
      "B": "Leave her at home with a hotline number and take no further action that night",
      "C": "Recognize imminent danger, follow local hold law, involve medical control and transport",
      "D": "Ask a neighbor to watch her for one hour and then leave the scene as planned"
    },
    "answer": "C",
    "explanation": "An attempt with an ongoing plan and a note indicates imminent risk, and emergency hold laws allow evaluation despite refusal, along with the need for medical treatment of the ingestion. Accepting refusal ignores the lack of safety. A hotline number alone is not enough for a patient with a plan. A neighbor watching for an hour is not a safe or lawful alternative.",
    "id": 249
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 25,
    "question": "An older man begins to hit a paramedic during a call for confusion. His glucose is 41 mg/dL. After the scene is made safe, what is the best step?",
    "options": {
      "A": "Treat the hypoglycemia, since low glucose can cause aggressive confusion",
      "B": "Give a sedative at once without checking anything else about his condition first",
      "C": "Place him in a prone restraint until the police officers have arrived on the scene",
      "D": "Document that he is a violent person and leave him with the family afterward"
    },
    "answer": "A",
    "explanation": "Hypoglycemia can produce confusion and combativeness, and correcting it usually resolves the behavior, so a medical cause must be treated first. A sedative would hide the problem and risk breathing depression. Prone restraint is dangerous. Labeling him violent and leaving ignores a treatable emergency and is neglect.",
    "id": 250
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "A 24-year-old woman at 38 weeks gravida 3 para 2 is crowning during a contraction at her home, with the head visible, and a hospital is 25 minutes away. What is the best action?",
    "options": {
      "A": "Cross her legs and instruct her to hold back the baby until arrival at the hospital.",
      "B": "Prepare for delivery on scene, control the head as it emerges, and support the infant.",
      "C": "Place her flat on the stretcher and begin transport with lights and siren immediately.",
      "D": "Perform an internal examination to measure cervical dilation before deciding about transport."
    },
    "answer": "B",
    "explanation": "Crowning means the birth is minutes away, so preparing to deliver on scene and gently controlling the head is correct. Holding the legs together is dangerous and can injure mother and baby. Transporting a crowning patient flat risks an unplanned delivery in a moving vehicle. Internal examinations are not performed in the field and add infection and bleeding risk without changing management.",
    "id": 251
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "After the baby's head delivers, the paramedic finds a loose loop of umbilical cord around the neck, and the infant is still in the vagina. What should the paramedic do?",
    "options": {
      "A": "Slip the loose loop gently over the baby's head and continue guiding delivery.",
      "B": "Cut the cord immediately without clamping it and pull the infant out quickly.",
      "C": "Leave the loop in place and begin suctioning to clear the nose first.",
      "D": "Pull the cord tight to confirm it is attached before delivering the shoulders."
    },
    "answer": "A",
    "explanation": "A loose loop can be lifted over the head, which keeps the cord intact and the baby oxygenated. Cutting without clamping causes bleeding and is reserved for a tight loop that cannot be slipped, and only after two clamps are placed. Leaving the loop and suctioning delays correct management. Pulling the cord tight would compress it and risks tearing it.",
    "id": 252
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "During delivery the head emerges and then retracts tightly against the perineum, and gentle downward traction does not deliver the anterior shoulder. Which action is the first maneuver?",
    "options": {
      "A": "Apply firm pressure to the top of the uterus to push the baby out.",
      "B": "Pull harder on the head while the mother pushes hard with the next contraction to deliver the shoulder.",
      "C": "Hyperflex the mother's thighs toward her abdomen and apply suprapubic pressure above the pelvis.",
      "D": "Rotate the baby's head sharply to the side while the mother rests flat between her contractions."
    },
    "answer": "C",
    "explanation": "The McRoberts position with suprapubic pressure widens the pelvic outlet and dislodges the trapped shoulder. Fundal pressure drives the shoulder harder into the pubic bone and worsens the impaction. Pulling on the head can stretch and permanently injure the brachial plexus nerves. Sharp rotation of the head does not free the shoulder and can injure the neck.",
    "id": 253
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "A paramedic sees a pulsating umbilical cord protruding from the vagina of a woman at 39 weeks after her membranes ruptured. What is the best next step?",
    "options": {
      "A": "Push the cord back into the vagina with two fingers and place the patient on her right side.",
      "B": "Place her in a knee-chest position, lift the presenting part off the cord, and transport.",
      "C": "Clamp and cut the cord at once and then deliver the baby on scene without any further help.",
      "D": "Cover the patient with blankets and wait for contractions to become stronger."
    },
    "answer": "B",
    "explanation": "Relieving pressure on the cord with a gloved hand and a knee-chest or Trendelenburg position preserves fetal oxygen supply during urgent transport. Pushing the cord back can compress or twist it further and a right side position gives no relief. Cutting a pulsating cord before birth would cut off the baby's oxygen. Waiting for stronger contractions increases cord compression and fetal injury.",
    "id": 254
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "A 29-year-old woman 20 minutes after home delivery has a soft, boggy fundus above the umbilicus and heavy bleeding, with a heart rate of 128 and pale skin. What is the priority intervention?",
    "options": {
      "A": "Pull firmly on the umbilical cord to remove any remaining placenta.",
      "B": "Pack the vagina tightly with gauze and place the patient upright.",
      "C": "Allow oral fluids and position her flat for several minutes before reassessing.",
      "D": "Perform firm fundal massage, place large-bore IV access, and treat shock."
    },
    "answer": "D",
    "explanation": "A soft fundus indicates uterine atony, and firm massage with IV access and shock treatment addresses the cause and the circulation together. Pulling on the cord can invert the uterus. Packing the vagina conceals bleeding behind the pack and does not make the uterus contract. Oral fluids and waiting delay treatment of a patient who is already in compensated shock.",
    "id": 255
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "A 31-year-old pregnant woman at 35 weeks has a blood pressure of 172 over 114, a severe headache, and flashing lights, and then has a generalized seizure that ends after 90 seconds. What is the drug of choice?",
    "options": {
      "A": "Magnesium sulfate given IV over 15 to 20 minutes after protecting the airway.",
      "B": "Dextrose 50 percent given IV push as the first-line treatment for the seizure before glucose is checked.",
      "C": "Morphine 4 mg IV for pain and hypertension control during transport to the receiving obstetric unit.",
      "D": "Diphenhydramine 50 mg IV to reduce swelling and calm the patient."
    },
    "answer": "A",
    "explanation": "Magnesium sulfate treats eclamptic seizures and prevents recurrence, so it is first line once the airway is protected. Dextrose helps only if a glucose check shows hypoglycemia. Morphine does not treat seizure or the underlying vascular spasm. Diphenhydramine has no role in eclampsia and could cause sedation that clouds the neurologic assessment.",
    "id": 256
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "A patient receiving a magnesium sulfate infusion for eclampsia becomes drowsy, her respiratory rate drops to 8, and her patellar reflexes are absent. What should the paramedic give?",
    "options": {
      "A": "Naloxone 2 mg intravenously to reverse presumed opioid-related respiratory depression.",
      "B": "Additional magnesium sulfate to prevent recurrent seizure activity in the next hour.",
      "C": "Calcium gluconate 1 gram intravenously, with ventilatory support as needed.",
      "D": "Labetalol 20 mg intravenously to lower the blood pressure promptly."
    },
    "answer": "C",
    "explanation": "Lost reflexes and slow breathing indicate magnesium toxicity, which calcium reverses, with ventilation as a bridge. Naloxone reverses opioids and is not the cause here. More magnesium would deepen the toxicity and could stop breathing. Labetalol treats blood pressure and could worsen drowsiness and hypotension without correcting the toxic effect.",
    "id": 257
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "A 22-year-old woman in her third trimester reports painless bright red vaginal bleeding soaking two pads and has a soft, nontender uterus. What should the paramedic avoid?",
    "options": {
      "A": "Placing the patient in a left lateral position during transport.",
      "B": "Starting a large-bore IV line and giving oxygen if hypoxic.",
      "C": "Performing an internal vaginal examination to find the source of bleeding.",
      "D": "Notifying the receiving obstetric unit about the bleeding and gestational age."
    },
    "answer": "C",
    "explanation": "Painless bright red third trimester bleeding suggests placenta previa, and a vaginal examination can tear the placenta and cause massive hemorrhage. Left lateral positioning, IV access, and oxygen are standard supportive care. Early notification of the obstetric unit is appropriate and speeds preparation of the surgical team.",
    "id": 258
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "A 28-year-old woman at 30 weeks, restrained in a vehicle collision, is on a long board. Her blood pressure is 88 over 52 and she feels dizzy lying flat. What should the paramedic do?",
    "options": {
      "A": "Elevate her legs and lower the head of the board to improve blood return to the heart.",
      "B": "Tilt the board 15 to 30 degrees to the left or manually displace the uterus left.",
      "C": "Roll her flat onto her back and remove the cervical collar to improve her comfort and breathing.",
      "D": "Withhold fluids because of her pregnancy and give a vasopressor first."
    },
    "answer": "B",
    "explanation": "Left tilt or manual uterine displacement relieves compression of the vena cava, restoring venous return while keeping spinal protection. Lowering the head and raising the legs does not relieve the uterine compression. Removing the collar does nothing for the hypotension and violates spinal motion restriction. Vasopressors reduce uterine blood flow, and fluids are the preferred first treatment.",
    "id": 259
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 26,
    "question": "A 24-year-old woman reports being sexually assaulted an hour ago, has no life-threatening injuries, and asks to wash and change clothes before going to the hospital. What is the best response?",
    "options": {
      "A": "Allow her to wash and change since she feels uncomfortable, and ask for details afterward at the hospital.",
      "B": "Explain gently why washing could destroy evidence, offer privacy, and bag any removed clothing in paper.",
      "C": "Insist on a complete and detailed account of the assault on scene so that police can use it.",
      "D": "Place all her clothing in a sealed plastic bag and clean her gently with moist wipes."
    },
    "answer": "B",
    "explanation": "Gentle explanation, privacy, and paper bagging preserve evidence while respecting the patient's autonomy and dignity. Washing and changing destroys forensic material that may support prosecution and medical care. Demanding a detailed account is harmful and unnecessary for field care. Plastic bags trap moisture and degrade biological evidence, and wiping the patient also removes it.",
    "id": 260
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A term newborn is limp and apneic after delivery. After drying, stimulation, and positioning, the infant is still apneic with a heart rate of 80. What is the next step?",
    "options": {
      "A": "Begin chest compressions immediately at a ratio of 3 compressions to 1 breath using two thumbs.",
      "B": "Give epinephrine intravenously at 0.01 mg/kg through an umbilical venous catheter because the heart rate is low.",
      "C": "Continue stimulating the infant by flicking the feet for another full minute.",
      "D": "Start positive pressure ventilation with a bag and mask at 40 to 60 breaths per minute."
    },
    "answer": "D",
    "explanation": "An apneic newborn with a heart rate below 100 needs effective ventilation first, since newborn problems are mainly respiratory. Compressions are started only when the heart rate stays below 60 despite 30 seconds of effective ventilation. Epinephrine comes later still. Continued stimulation wastes time when the baby is already apneic after the initial steps.",
    "id": 261
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "During newborn resuscitation, the heart rate remains 48 after 30 seconds of ventilation with visible chest rise. Which action is correct?",
    "options": {
      "A": "Begin compressions with two thumbs at a ratio of 3 compressions to 1 breath.",
      "B": "Stop ventilation and give a 20 mL/kg saline bolus before anything else.",
      "C": "Switch to compressions at 30 compressions to 2 breaths for a single rescuer.",
      "D": "Increase oxygen concentration to 100 percent but wait another minute before compressions."
    },
    "answer": "A",
    "explanation": "A heart rate below 60 despite effective ventilation requires compressions at 3 to 1, with the two-thumb technique and 100 percent oxygen. A large saline bolus is for suspected blood loss and not first. The 30 to 2 ratio is for older children and adults. Waiting an additional minute delays circulation to a baby already failing.",
    "id": 262
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A paramedic needs to give epinephrine to a 3.5 kg newborn in arrest through an umbilical venous catheter. The 0.1 mg/mL concentration is available. What volume is the intended dose range?",
    "options": {
      "A": "0.35 to 1.05 mL, which equals 0.1 to 0.3 mL per kilogram.",
      "B": "3.5 to 7 mL, which equals 1 to 2 mL per kilogram.",
      "C": "0.035 to 0.1 mL, which equals 0.01 to 0.03 mL per kilogram.",
      "D": "1.75 to 3.5 mL, which equals 0.5 to 1 mL per kilogram."
    },
    "answer": "A",
    "explanation": "The IV dose is 0.01 to 0.03 mg/kg, which is 0.1 to 0.3 mL/kg of the 0.1 mg/mL concentration, giving 0.35 to 1.05 mL. The 1 to 2 mL per kilogram volume would be a tenfold overdose. The 0.01 to 0.03 mL per kilogram amount is a tenfold underdose. The 0.5 to 1 mL per kilogram volume is the higher endotracheal dose, not the intravenous one.",
    "id": 263
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A 7-year-old presents with a respiratory rate of 14, weak cry, and a heart rate of 56 after an asthma attack, and he is drowsy. What is the priority?",
    "options": {
      "A": "Give a third albuterol nebulizer treatment and monitor the oxygen saturation closely while preparing for transport.",
      "B": "Assist ventilations with a bag-valve-mask and oxygen, treating the bradycardia as hypoxia.",
      "C": "Administer atropine 0.02 mg/kg IV for the slow heart rate before any airway interventions are attempted.",
      "D": "Place the child supine and obtain a 12-lead ECG to find the cause."
    },
    "answer": "B",
    "explanation": "Slow breathing, drowsiness, and bradycardia signal respiratory failure and impending arrest, so ventilation with oxygen is first. Another nebulizer cannot work in a child who is moving too little air. Atropine treats slow rates from vagal causes, not from hypoxia. A 12-lead ECG delays airway support and will not change immediate management.",
    "id": 264
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A 2-year-old has a barking cough, stridor at rest, and mild retractions, and is sitting calmly in her father's arms. What is the most appropriate treatment?",
    "options": {
      "A": "Examine the throat with a tongue depressor and a light to look carefully for swelling of the epiglottis.",
      "B": "Place her flat on the stretcher and apply a nonrebreather mask firmly over her face for oxygen.",
      "C": "Give oral antibiotics, recommend fluids, and send the family home with instructions to return if worse.",
      "D": "Keep her calm, give blow-by oxygen, and give nebulized epinephrine and dexamethasone."
    },
    "answer": "D",
    "explanation": "This is croup with stridor at rest, treated with a calm approach, nebulized epinephrine, and a steroid. Looking in the throat can trigger complete obstruction if epiglottitis is present. A flat position and a mask that frightens the child may worsen the stridor. Croup is viral so antibiotics do not help, and stridor at rest needs treatment and monitoring.",
    "id": 265
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A 4-year-old has been seizing for 7 minutes with no IV access, weighing 16 kg. Glucose is 110 mg/dL. Which treatment is appropriate?",
    "options": {
      "A": "Midazolam 0.2 mg/kg intranasally or 5 mg intramuscularly according to local protocol.",
      "B": "Dextrose 10 percent at 2 mL/kg given as a rapid IV push now to correct the low glucose.",
      "C": "Magnesium sulfate 4 grams intravenously over 15 minutes for seizure control, as is used in pregnancy.",
      "D": "Acetaminophen 15 mg/kg given rectally to lower the temperature and stop the ongoing seizure activity."
    },
    "answer": "A",
    "explanation": "A seizure lasting beyond 5 minutes needs a benzodiazepine, and midazolam can be given intranasally or intramuscularly without IV access. Dextrose is for low glucose, and this glucose is normal. Magnesium is for eclamptic seizures in pregnancy. Acetaminophen lowers fever but does not stop a seizure.",
    "id": 266
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A 3-week-old infant has a rectal temperature of 38.4 degrees Celsius, feeds poorly, and is sleepy but arousable. What is the best management?",
    "options": {
      "A": "Give acetaminophen and advise the family to see the pediatrician in the morning for a recheck.",
      "B": "Treat as a febrile seizure risk and let the parents refuse transport if they decline after counseling.",
      "C": "Transport for urgent hospital evaluation because of risk for serious bacterial infection.",
      "D": "Cool the infant with an alcohol sponge bath and recheck the temperature again in one hour at home."
    },
    "answer": "C",
    "explanation": "A fever in an infant under 28 days is an emergency because sepsis and meningitis can be present with few signs, so urgent hospital evaluation is needed. Antipyretics and delayed follow-up leave a possible infection untreated. Febrile seizures occur at older ages and the infant has not seized. Alcohol baths are dangerous and do not treat the cause.",
    "id": 267
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A 9-year-old with vomiting and abdominal pain has deep, rapid breathing, a fruity breath odor, dry mucosa, and a glucose of 480 mg/dL. Which fluid approach is best?",
    "options": {
      "A": "Give a 10 mL/kg bolus of normal saline and reassess before further fluids.",
      "B": "Give rapid boluses of 60 mL/kg of normal saline to correct dehydration quickly.",
      "C": "Give 25 grams of dextrose intravenously to improve level of consciousness.",
      "D": "Withhold all IV fluids until insulin can be started at the hospital."
    },
    "answer": "A",
    "explanation": "This is diabetic ketoacidosis, which needs careful fluid resuscitation with reassessment, because rapid large volumes increase cerebral edema risk. Large rapid boluses are inappropriate unless shock is present. Dextrose would worsen severe hyperglycemia. Withholding fluids leaves dehydration and poor perfusion untreated, and insulin is given only after fluids in the hospital.",
    "id": 268
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A 12-kg toddler is in pulseless ventricular fibrillation. Pads are attached. What is the correct initial energy for defibrillation?",
    "options": {
      "A": "12 joules, equal to 1 joule per kilogram.",
      "B": "24 joules, equal to 2 joules per kilogram.",
      "C": "48 joules, equal to 4 joules per kilogram.",
      "D": "120 joules, which is the adult biphasic dose."
    },
    "answer": "B",
    "explanation": "The first pediatric shock is 2 J/kg, which is 24 joules for 12 kg. One joule per kilogram is the lower dose for cardioversion and may be inadequate. Four joules per kilogram is the dose for the second and later shocks. An adult dose of 120 joules is too high for this size child and could injure the heart.",
    "id": 269
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 27,
    "question": "A paramedic finds a 5-month-old with bruising on the torso and ears, who cannot yet roll over, and the parent offers no explanation. What action is appropriate?",
    "options": {
      "A": "Treat the injuries, transport, document findings, and report suspected abuse per state law.",
      "B": "Confront the caregiver directly about the injuries and request a confession before leaving the scene.",
      "C": "Provide first aid for the bruises and leave the infant at home with pediatrician follow-up.",
      "D": "Wait for proof of abuse before notifying any outside agency, the hospital, or child protective services."
    },
    "answer": "A",
    "explanation": "Bruising on the torso and ears in a non-mobile infant is a red flag, and EMS providers are mandated reporters who act on reasonable suspicion. Confronting the caregiver is outside the role and may endanger the child and the scene. Leaving the infant at home leaves a suspected victim at risk. Proof is not required, and waiting delays protective action.",
    "id": 270
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A 78-year-old man on metoprolol has been vomiting blood. His heart rate is 92 and his blood pressure is 102 over 64, and his skin is pale and clammy. How should the paramedic interpret these findings?",
    "options": {
      "A": "The vital signs are reassuring because the heart rate is under 100 and pressure is acceptable.",
      "B": "A heart rate of 92 on a beta blocker can signal significant blood loss and shock.",
      "C": "The pallor is likely from his age and does not need further action.",
      "D": "The blood pressure is high for a bleeding patient and should be treated first."
    },
    "answer": "B",
    "explanation": "Beta blockers blunt the compensatory rise in heart rate, so a rate of 92 in a bleeding older adult with pallor and clamminess signals real volume loss. Calling the numbers reassuring ignores the medication effect. Attributing pallor to age dismisses a sign of shock. A pressure of 102 over 64 is not high, and treating it first would be incorrect.",
    "id": 271
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A 70-year-old woman with sudden shortness of breath, weakness, and nausea denies chest pain. Her oxygen saturation is 93 percent. What is the most important next assessment?",
    "options": {
      "A": "A blood glucose check only, because weakness is explained by low sugar.",
      "B": "A stroke scale because nausea and weakness always indicate stroke in older women.",
      "C": "A 12-lead ECG to look for an atypical acute coronary syndrome.",
      "D": "An abdominal exam for appendicitis since nausea is the main symptom."
    },
    "answer": "C",
    "explanation": "Older women often have heart attacks without chest pain, presenting with dyspnea, weakness, and nausea, so a 12-lead ECG is key. Glucose should be checked but cannot be the only test. Nausea and weakness do not always mean stroke. Appendicitis is a poor fit for sudden dyspnea and is less likely than a cardiac cause.",
    "id": 272
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A 74-year-old man on warfarin fell from standing and struck his head, with a small scalp bruise. He is alert with normal vital signs and wants to stay home. What is the best response?",
    "options": {
      "A": "Recommend hospital evaluation with imaging because anticoagulation raises the risk of delayed intracranial bleeding.",
      "B": "Accept the refusal at once because a normal neurologic examination reliably excludes any serious intracranial injury.",
      "C": "Advise him to take extra warfarin tonight to prevent further clotting problems at the bruise site.",
      "D": "Tell him to sleep at home and return only if he develops any visible bleeding within one week."
    },
    "answer": "A",
    "explanation": "Anticoagulated older adults can have intracranial bleeding with a normal exam, and bleeding can be delayed, so imaging is warranted. A normal exam does not exclude hemorrhage. Extra warfarin would increase bleeding risk. Waiting at home and watching for bleeding delays diagnosis until serious deterioration has occurred.",
    "id": 273
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A 79-year-old woman with known dementia, who normally recognizes her daughter and walks with a walker, is new today in not recognizing anyone and is drowsy. What is the most likely explanation?",
    "options": {
      "A": "Normal progression of dementia that requires no further evaluation today.",
      "B": "Delirium from an acute cause such as infection layered on her dementia.",
      "C": "A personality change from depression that will resolve with reassurance.",
      "D": "Intentional refusal to cooperate because she dislikes the crew."
    },
    "answer": "B",
    "explanation": "An abrupt change from baseline, with drowsiness, is delirium until shown otherwise and usually has a treatable cause such as infection, drugs, or hypoglycemia. Dementia progresses over months, not hours. Depression does not cause acute drowsiness. Labeling it as refusal blames the patient and misses a medical emergency.",
    "id": 274
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A hospice patient with advanced cancer is in severe pain and short of breath. The family wants her kept at home and has a valid DNR order. What is the best action?",
    "options": {
      "A": "Begin CPR immediately regardless of the documented order, since she is still breathing but struggling to speak.",
      "B": "Provide comfort treatment per protocol, contact the hospice team, and avoid unwanted transport.",
      "C": "Transport to the emergency department for a full workup despite the family's wishes and the hospice plan.",
      "D": "Withhold pain medication because it might shorten her life further."
    },
    "answer": "B",
    "explanation": "Comfort measures and a call to the hospice team honor her goals, and the DNR applies only to cardiac arrest. CPR is not indicated since she is breathing and has a valid order. Transport against stated wishes is not needed for symptom control. Withholding analgesia causes needless suffering, and opioids given for comfort are appropriate.",
    "id": 275
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A 450-pound patient needs endotracheal intubation. Oxygen saturation drops quickly during attempts. Which technique best improves oxygenation and the laryngoscopy view?",
    "options": {
      "A": "Place the patient flat and remove the pillow from under the head for a better view.",
      "B": "Withhold preoxygenation because the patient is already hypoxic and every second of delay matters now.",
      "C": "Place the patient in the Trendelenburg position to increase venous return before attempting laryngoscopy.",
      "D": "Use the ramped position with ears level with the sternum and apneic oxygenation."
    },
    "answer": "D",
    "explanation": "Ramping aligns the airway axes and raises the functional residual capacity, and apneic oxygenation extends safe apnea time. A flat position worsens the view and lung volume. Skipping preoxygenation shortens the time before desaturation. Trendelenburg causes the abdomen to push on the diaphragm and reduces ventilation.",
    "id": 276
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A dialysis patient who missed two sessions has weakness, a heart rate of 48, and a wide QRS with peaked T waves. Which treatment comes first?",
    "options": {
      "A": "Calcium chloride 1 gram IV given slowly to stabilize the cardiac membrane and protect the heart.",
      "B": "A 1 liter normal saline bolus given rapidly to correct a suspected low blood volume state.",
      "C": "Atropine 3 mg IV for the slow heart rate, without giving any other medication first.",
      "D": "Furosemide 80 mg IV because the dialysis patient's kidneys will respond by removing the excess potassium."
    },
    "answer": "A",
    "explanation": "Peaked T waves and a wide QRS suggest hyperkalemia, and calcium protects the heart within minutes. A large saline bolus risks pulmonary edema in a dialysis patient. Atropine does not treat hyperkalemia-driven conduction disease. Furosemide is unlikely to work in a patient whose kidneys make little urine.",
    "id": 277
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A patient with a left ventricular assist device is found unresponsive, with no palpable pulse and a silent pump. The controller alarm is sounding and the batteries are dead. What should the paramedic do?",
    "options": {
      "A": "Treat as normal and wait for a palpable pulse before acting.",
      "B": "Replace the batteries or connect to power, check the controller, and begin compressions if no signs of life.",
      "C": "Apply a blood pressure cuff and treat only if the systolic pressure falls below 50 after repeated measurements.",
      "D": "Disconnect the driveline from the controller to reset the whole system before taking any other action."
    },
    "answer": "B",
    "explanation": "A dead battery stops the pump, so restoring power and the controller is the first fix, and compressions are used if there are no signs of life. LVAD patients often lack a pulse, but this one has a silent pump. A cuff is unreliable in continuous flow. Disconnecting the driveline would stop the device permanently and cause severe harm.",
    "id": 278
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A deaf patient who uses sign language has chest pain, and the daughter offers to interpret. What is the best approach?",
    "options": {
      "A": "Use the daughter alone as the interpreter because she knows the patient best and is already present.",
      "B": "Write a list of questions on paper and ignore the lack of a qualified medical interpreter.",
      "C": "Skip the history entirely and treat only the findings seen on the cardiac monitor and the vital signs.",
      "D": "Use a qualified interpreter, in person or by video, and communicate with the patient directly."
    },
    "answer": "D",
    "explanation": "A qualified interpreter gives accurate, private, complete communication, which the law requires, and the paramedic should address the patient directly. A family member may filter, shift meaning, or be emotionally affected. Written notes alone limit nuance in an emergency. Skipping the history misses key information.",
    "id": 279
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 28,
    "question": "A caregiver will not let an 84-year-old patient speak alone. The patient has bruises on the inner arms in various stages of healing and is thin and withdrawn. What action is required?",
    "options": {
      "A": "Treat only the presenting complaint, take no further action, and complete the call without extra documentation.",
      "B": "Confront the caregiver in front of the patient and demand an immediate explanation for every bruise.",
      "C": "Document objectively, transport for evaluation, and report suspected elder abuse per state law.",
      "D": "Leave the home once the caregiver says the bruises are only from accidental bumps against furniture."
    },
    "answer": "C",
    "explanation": "Bruises in different stages, withdrawal, and a controlling caregiver are red flags, and EMS providers must report reasonable suspicion while documenting facts and ensuring safe evaluation. Ignoring the signs leaves a vulnerable adult at risk. Confrontation is unsafe and not the paramedic's role. Accepting the explanation and leaving ends the chance to protect the patient.",
    "id": 280
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A marathon runner collapses with a rectal temperature of 41.5 degrees Celsius, confusion, and hot, wet skin. What is the priority treatment?",
    "options": {
      "A": "Give acetaminophen 1 gram orally and transport with minimal cooling during the trip.",
      "B": "Begin rapid whole-body cooling with cold water immersion and then transport.",
      "C": "Give a large dose of IV furosemide to remove excess body fluid.",
      "D": "Wrap the patient in blankets to treat shivering and slowly rewarm."
    },
    "answer": "B",
    "explanation": "Heat stroke damages the brain and organs in proportion to time above 40 degrees, so immediate cold water cooling is the treatment, before transport. Acetaminophen does not work because the cause is heat overload, not a reset set point. Diuretics worsen dehydration and kidney injury. Blankets would trap heat and worsen the condition.",
    "id": 281
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A 70-year-old man found in an unheated house in winter has a core temperature of 29 degrees Celsius, a slow pulse, and is barely responsive. What is the best handling?",
    "options": {
      "A": "Rub the limbs vigorously and give a warm alcoholic drink to restore circulation and bring back his color.",
      "B": "Have him walk to the ambulance on his own to improve circulation as he slowly warms up.",
      "C": "Handle gently, keep him horizontal, remove wet clothing, and begin active external rewarming.",
      "D": "Place him in a hot bath at 45 degrees Celsius for rapid rewarming of his core and limbs."
    },
    "answer": "C",
    "explanation": "Moderate to severe hypothermia needs gentle handling, a horizontal position, dry insulation, and active external heat, because rough movement can trigger ventricular fibrillation. Rubbing and alcohol worsen heat loss and can drive cold blood to the core. Walking is dangerous for a cold heart. A very hot bath can burn skin and cause rewarming shock.",
    "id": 282
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A hypothermic patient at 27 degrees Celsius has no pulse after a full 60-second check, and the monitor shows ventricular fibrillation. What is the most appropriate management?",
    "options": {
      "A": "Withhold all resuscitation because he is too cold to survive.",
      "B": "Begin CPR, give one shock, and continue CPR while transporting to rewarm.",
      "C": "Give three shocks at 360 joules and 3 doses of epinephrine at once.",
      "D": "Wait until the temperature reaches 35 degrees Celsius before any compressions."
    },
    "answer": "B",
    "explanation": "Hypothermic arrest requires CPR and a limited shock approach per local protocol, with further shocks and drugs often delayed until rewarming, and transport to a center with extracorporeal rewarming. The cold brain may survive long arrest, so withholding is wrong. Repeated shocks and drugs are not effective in a very cold heart. Delaying compressions until rewarmed allows the brain to go without flow.",
    "id": 283
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A paramedic is treating a child pulled from a swimming pool who is pulseless and apneic. Which approach is correct?",
    "options": {
      "A": "Perform abdominal thrusts to drain the water from the lungs and stomach before attempting any ventilation.",
      "B": "Start with chest compressions only and delay any rescue breaths until the cardiac monitor and defibrillator arrive.",
      "C": "Wait for the dive team to confirm spinal safety before opening the airway or giving any breaths.",
      "D": "Open the airway, give rescue breaths, then begin compressions, since arrest is from hypoxia."
    },
    "answer": "D",
    "explanation": "Drowning arrest results from lack of oxygen, so rescue breaths are given early along with compressions. Abdominal thrusts cause vomiting and delay ventilation, and are not recommended without obstruction. Compression-only care leaves the patient without oxygen. Delaying the airway for spinal clearance is unnecessary without a mechanism of injury.",
    "id": 284
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A scuba diver surfaces after a rapid ascent holding his breath and within minutes becomes unresponsive with right-sided weakness. What is the most likely diagnosis?",
    "options": {
      "A": "Arterial gas embolism, treated with 100 percent oxygen and transport for recompression.",
      "B": "Simple ear barotrauma, treated by decongestants and rest on the boat until the pain has settled.",
      "C": "Hypoglycemia from heavy exertion, treated with oral glucose, rest, and observation for the next hour.",
      "D": "Carbon dioxide narcosis, treated by lowering the oxygen delivery to the diver and slowing his breathing."
    },
    "answer": "A",
    "explanation": "Sudden stroke-like symptoms within minutes of a breath-holding ascent suggest arterial gas embolism from lung overexpansion, which needs high-flow oxygen and a recompression chamber. Ear barotrauma causes pain, not hemiparesis and collapse. Hypoglycemia can cause weakness but not this rapid onset after ascent. Reducing oxygen would worsen bubble effects.",
    "id": 285
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A hiker at 4,000 meters has severe breathlessness at rest, a cough with pink frothy sputum, and a saturation of 70 percent. What is the most important treatment?",
    "options": {
      "A": "Continue the ascent to the summit to complete the climb before treating him for any symptoms.",
      "B": "Give furosemide 40 mg IV to clear the fluid and have him rest at the same altitude.",
      "C": "Give morphine 5 mg IV for the breathlessness and keep him sedated and resting at the same altitude.",
      "D": "Descend immediately, give oxygen, and consider nifedipine if descent is delayed."
    },
    "answer": "D",
    "explanation": "High altitude pulmonary edema is treated by descent and oxygen, with nifedipine as an adjunct when descent is delayed. Continued ascent is dangerous. Diuretics cause volume depletion and do not treat the cause. Morphine depresses breathing and may worsen hypoxia.",
    "id": 286
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A golfer is struck by lightning with several others. One is awake and complaining of burns, and another is pulseless and not breathing. How should the paramedic triage?",
    "options": {
      "A": "Treat the awake patient first because he can benefit from pain control.",
      "B": "Wait for more help before beginning any care at the scene.",
      "C": "Treat the pulseless and apneic patient first with CPR and ventilation.",
      "D": "Declare the pulseless patient dead after a 30-second pulse check."
    },
    "answer": "C",
    "explanation": "Lightning victims in arrest have a good chance of recovery with prompt CPR and ventilation, so reverse triage treats them first. Treating the awake patient first ignores the one who can still be saved. Waiting for help delays the critical window. Declaring death early is wrong because many resuscitated victims needed prolonged efforts.",
    "id": 287
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A hiker is bitten on the forearm by a rattlesnake and has swelling above the wrist after 20 minutes. Which action should the paramedic avoid?",
    "options": {
      "A": "Marking the edge of swelling and writing the time on the skin.",
      "B": "Removing rings and immobilizing the arm at heart level.",
      "C": "Applying a tight tourniquet above the bite to stop the venom.",
      "D": "Transporting promptly to a hospital that stocks antivenom."
    },
    "answer": "C",
    "explanation": "A tourniquet concentrates venom in the limb and worsens tissue damage, so it should not be used. Marking the swelling tracks progression and guides antivenom. Removing rings and immobilizing the arm at heart level reduces damage from swelling. Early transport to a facility with antivenom is correct care.",
    "id": 288
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A jogger has a core temperature of 38.5 degrees Celsius, heavy sweating, nausea, weakness, and a normal mental status, with a heart rate of 118. What is the most likely diagnosis?",
    "options": {
      "A": "Heat stroke, needing immediate immersion in cold water to cool the core temperature to 39 degrees Celsius.",
      "B": "Heat cramps, needing only massage of the affected muscles and a drink of plain water.",
      "C": "Neuroleptic malignant syndrome, needing dantrolene by field protocol and immediate cooling of the patient.",
      "D": "Heat exhaustion, needing removal from heat, cooling, and fluid replacement."
    },
    "answer": "D",
    "explanation": "Heavy sweating, weakness, and a core temperature below 40 degrees with normal mentation fit heat exhaustion, which is treated with cooling and fluids. Heat stroke requires a temperature of 40 degrees or more with brain dysfunction. Cramps involve painful muscle spasm and no systemic signs. Neuroleptic malignant syndrome needs a drug history and rigidity, and is not suggested.",
    "id": 289
  },
  {
    "domain": "medical_ob_gyn",
    "chapter": 29,
    "question": "A paramedic arrives at a scene with a contaminated patient from a radiation accident who has a bleeding femoral wound. What is the correct order of priorities?",
    "options": {
      "A": "Delay all treatment of other injuries until the patient is fully decontaminated by the hazardous materials team.",
      "B": "Control the hemorrhage and treat life threats first, then remove clothing and decontaminate.",
      "C": "Wash the patient with a high-pressure hose over the whole body before any assessment is done.",
      "D": "Refuse all care until a radiation specialist measures the dose in the patient with a handheld meter."
    },
    "answer": "B",
    "explanation": "Radiation injury is rarely immediately fatal, so life threats such as hemorrhage come first, followed by removal of contaminated clothing and decontamination. Delaying care for decontamination risks death from bleeding. High-pressure washing spreads contamination and injures skin. Refusing care until a dose is measured abandons the patient.",
    "id": 290
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "A 62-year-old man has chest pressure, a heart rate of 52, blood pressure of 98 over 60, ST elevation in leads II, III, and aVF, and clear lungs. Which treatment should the paramedic avoid?",
    "options": {
      "A": "A 250 mL crystalloid bolus given cautiously to support right ventricular preload and blood pressure.",
      "B": "Aspirin 324 mg chewed once unless there is a known allergy or active bleeding present.",
      "C": "Fentanyl 25 micrograms IV for pain, given slowly with continuous blood pressure and rhythm monitoring.",
      "D": "Nitroglycerin 0.4 mg sublingual, which can drop preload in right ventricular infarction."
    },
    "answer": "D",
    "explanation": "An inferior infarct with low pressure and clear lungs suggests right ventricular involvement, so nitrates can cause profound hypotension and are avoided. Fluid supports the preload the right ventricle depends on. Aspirin is part of standard therapy for acute coronary syndrome. Small doses of fentanyl relieve pain when nitrates are not suitable.",
    "id": 291
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "A trauma patient has absent breath sounds on one side, a deviated trachea, distended neck veins, and a saturation of 84 percent with falling blood pressure. What is the priority?",
    "options": {
      "A": "Needle decompression of the affected chest followed by oxygen and reassessment.",
      "B": "A 12-lead ECG to look for a cardiac cause of the hypotension before any chest intervention.",
      "C": "A 1 liter crystalloid bolus given rapidly before any other intervention is attempted on the chest.",
      "D": "Application of a pelvic binder and immobilization of the extremities before any chest intervention is attempted."
    },
    "answer": "A",
    "explanation": "These findings indicate tension pneumothorax, which is treated immediately with needle decompression since it is rapidly fatal. An ECG delays treatment and will not identify this problem. Large boluses do not relieve the obstruction to venous return. A pelvic binder is useful for pelvic injury but does not correct the immediate cause of shock.",
    "id": 292
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "A 3-year-old with severe asthma weighs 14 kg and has been given oxygen, albuterol, and ipratropium. She is now drowsy, her respiratory rate is 18, and the chest is quiet. What is the best next action?",
    "options": {
      "A": "Observe her closely because the slowing of her breathing means that the asthma attack is easing.",
      "B": "Assist ventilations with a bag-valve-mask and prepare for escalation of care.",
      "C": "Give a larger dose of albuterol by nebulizer and wait 15 minutes before reassessing her again.",
      "D": "Give an oral antihistamine and place her supine for rest while she is monitored closely."
    },
    "answer": "B",
    "explanation": "Drowsiness, a slowing rate, and a quiet chest signal exhaustion and impending respiratory failure, so assisted ventilation is needed. Interpreting slower breathing as improvement misses the danger. More nebulized medication cannot work when little air is moving. Antihistamines do not treat asthma, and lying supine increases distress.",
    "id": 293
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "After a field delivery, a mother has a soft fundus and heavy bleeding. The paramedic has performed fundal massage and started IV access. Which additional treatment fits protocol?",
    "options": {
      "A": "Pack the vagina tightly with gauze and withhold all further treatment until arrival at the hospital.",
      "B": "Give oxytocin and tranexamic acid 1 gram IV over 10 minutes within 3 hours.",
      "C": "Give magnesium sulfate 4 grams IV over 15 minutes to relax the uterus and slow the bleeding.",
      "D": "Apply an ice pack to the fundus and place the patient upright with her legs lowered."
    },
    "answer": "B",
    "explanation": "Uterine atony is treated with massage, oxytocin to contract the uterus, tranexamic acid when protocol allows, and fluids. Packing the vagina hides bleeding and does not make the uterus contract. Magnesium relaxes smooth muscle and would worsen atony. Ice and an upright position do not stop the hemorrhage.",
    "id": 294
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "A 24-year-old man has a respiratory rate of 4, pinpoint pupils, and a saturation of 78 percent. What should be done first?",
    "options": {
      "A": "Ventilate with a bag-valve-mask and oxygen, then give naloxone.",
      "B": "Give naloxone 2 mg intranasally and wait for him to wake up.",
      "C": "Start an IV and give 25 grams of dextrose before any airway care.",
      "D": "Give activated charcoal by mouth to limit absorption of the drug."
    },
    "answer": "A",
    "explanation": "Hypoxia is the immediate killer in opioid overdose, so ventilation with oxygen comes first and naloxone follows. Giving naloxone alone and waiting leaves a hypoxic patient without support. Dextrose is needed only if glucose is low. Charcoal by mouth is unsafe in a patient who cannot protect the airway.",
    "id": 295
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "A patient with a tricyclic antidepressant overdose has a QRS of 140 milliseconds and a blood pressure of 84 over 50. Which drug is indicated?",
    "options": {
      "A": "Sodium bicarbonate 1 to 2 mEq/kg IV to treat sodium channel blockade.",
      "B": "Amiodarone 300 mg IV given over 10 minutes to slow the wide complex rhythm and prevent arrest.",
      "C": "Atropine 1 mg IV to speed the heart rate and widen the perfusion of the brain and heart.",
      "D": "Flumazenil 0.2 mg IV given over 30 seconds to reverse the sedative effect of the overdose."
    },
    "answer": "A",
    "explanation": "A wide QRS in a tricyclic overdose reflects sodium channel blockade, which sodium bicarbonate reverses. Amiodarone prolongs conduction further and can worsen the toxicity. Atropine does not correct the conduction block. Flumazenil is dangerous in tricyclic overdose because it can provoke seizures.",
    "id": 296
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "A paramedic is de-escalating an agitated, delusional 35-year-old man whose glucose is 44 mg/dL and who is sweaty and tremulous. What is the best next step?",
    "options": {
      "A": "Give midazolam 5 mg IM to control the behavior immediately.",
      "B": "Restrain him in a prone position and wait for law enforcement.",
      "C": "Give dextrose, since a medical cause may explain the behavior.",
      "D": "Transport as a psychiatric patient without further treatment or tests."
    },
    "answer": "C",
    "explanation": "Low glucose can mimic psychosis and is treated quickly, so correcting it may resolve the behavior. Sedating first hides a treatable problem and risks respiratory depression. Prone restraint is dangerous and should be avoided. Labeling the patient psychiatric without treatment risks missing a dangerous medical cause.",
    "id": 297
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "During a computer adaptive exam, an examinee answers several difficult items correctly and then sees a series of very hard questions. How should the examinee interpret this?",
    "options": {
      "A": "The examinee is failing the test, so effort should be reduced in order to save time and energy.",
      "B": "The test has ended early and quietly because the computer is certain that the passing result is secure.",
      "C": "The test is repeating the same items and the examinee should skip them to save time.",
      "D": "The adaptive test is giving harder items because answers are correct, which is expected."
    },
    "answer": "D",
    "explanation": "Harder questions are expected when a candidate is answering correctly, since the computer selects items near the candidate's ability. It does not mean failure, and reducing effort would waste the chance to pass. The exam ends only when confidence is reached, not because items feel hard. Items cannot be skipped, and answering each carefully is required.",
    "id": 298
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "A patient in stable ventricular tachycardia has a heart rate of 160, a blood pressure of 124 over 76, and clear mentation. Which statement reflects the best approach on an exam item?",
    "options": {
      "A": "Treat with per-protocol antiarrhythmic medication and monitor closely, since the patient is stable.",
      "B": "Defibrillate immediately at 200 joules because the rhythm is wide and looks dangerous on the monitor.",
      "C": "Withhold treatment and simply observe because the patient has no symptoms and a normal pressure.",
      "D": "Perform CPR at once because ventricular rhythms always require chest compressions to be started."
    },
    "answer": "A",
    "explanation": "A stable patient with ventricular tachycardia and a pulse is treated with an antiarrhythmic such as amiodarone, with careful monitoring and readiness to cardiovert if unstable. Defibrillation is for pulseless rhythms. Observation alone is inadequate for a dangerous rhythm. CPR is for a patient without a pulse, not one with normal pressure.",
    "id": 299
  },
  {
    "domain": "clinical_judgment",
    "chapter": 30,
    "question": "A paramedic must calculate a dose of 0.01 mg/kg epinephrine for a 20 kg child using 0.1 mg/mL epinephrine. What volume is correct?",
    "options": {
      "A": "0.2 mL, because the child needs 0.02 mg.",
      "B": "1 mL, because the child needs 0.1 mg.",
      "C": "20 mL, because the child needs 2 mg.",
      "D": "2 mL, because the child needs 0.2 mg."
    },
    "answer": "D",
    "explanation": "The dose is 0.01 mg times 20 kg, which is 0.2 mg, and at 0.1 mg per mL that equals 2 mL. The 0.2 mL answer is a tenfold underdose. The 1 mL answer would give only half the intended dose. The 20 mL answer would be a tenfold overdose and dangerous.",
    "id": 300
  }
];
