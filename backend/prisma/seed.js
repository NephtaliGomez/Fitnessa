const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const exercises = [
  // PUSH DAY EXERCISES
  {
    name: 'Barbell Bench Press',
    muscleGroup: 'Chest',
    sets: 4,
    reps: '8-10',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/bench-press/800/450',
    videoUrl: 'https://www.youtube.com/embed/4Y2ZsPTPd9Y',
    instructions: `1. Lie flat on a bench with your eyes under the bar.
2. Grip the bar slightly wider than shoulder-width with an overhand grip.
3. Unrack the bar and hold it directly over your chest with arms fully extended.
4. Take a deep breath, brace your core, and retract your shoulder blades.
5. Lower the bar slowly to your mid-chest, keeping elbows at ~45 degrees.
6. Touch your chest lightly, then press powerfully back up to the starting position.
7. Keep your feet flat on the floor and your lower back slightly arched.
8. Exhale as you push the bar up. Do not bounce the bar off your chest.`,
  },
  {
    name: 'Incline Dumbbell Press',
    muscleGroup: 'Chest',
    sets: 3,
    reps: '10-12',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/incline-db/800/450',
    videoUrl: 'https://www.youtube.com/embed/8iPEnn-ltC8',
    instructions: `1. Set an adjustable bench to 30-45 degrees incline.
2. Sit on the bench and pick up a dumbbell in each hand, resting them on your thighs.
3. Kick the dumbbells up to shoulder level as you lie back on the bench.
4. Press the dumbbells up until your arms are nearly fully extended, palms facing forward.
5. Slowly lower the dumbbells back to chest level with control.
6. Keep your elbows at 45-75 degrees from your torso throughout.
7. Squeeze your chest at the top of the movement.
8. Keep your feet flat on the floor and core engaged throughout the set.`,
  },
  {
    name: 'Overhead Press',
    muscleGroup: 'Shoulders',
    sets: 4,
    reps: '6-8',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/ohp/800/450',
    videoUrl: 'https://www.youtube.com/embed/2yjwXTZQDDI',
    instructions: `1. Stand with feet shoulder-width apart, bar resting on your upper chest/front delts.
2. Grip the bar just outside shoulder width with an overhand grip.
3. Take a deep breath, brace your core and glutes for stability.
4. Press the bar straight up over your head, moving your head back slightly to clear the bar.
5. Once the bar passes your head, push your head forward so your ears align with your upper arms.
6. Lock out your elbows at the top, bar positioned over the back of your head.
7. Lower the bar back to the starting position under control.
8. Do not lean back excessively — keep your torso upright.`,
  },
  {
    name: 'Lateral Raises',
    muscleGroup: 'Shoulders',
    sets: 3,
    reps: '12-15',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/lateral-raise/800/450',
    videoUrl: 'https://www.youtube.com/embed/3VcKaXpzqRo',
    instructions: `1. Stand upright holding a dumbbell in each hand at your sides.
2. Keep a slight bend in your elbows throughout the movement.
3. Raise both arms out to the sides until they reach shoulder height.
4. Lead with your elbows, not your wrists — imagine pouring water from a pitcher.
5. Pause briefly at the top, feeling the burn in your medial deltoids.
6. Slowly lower the dumbbells back to the starting position — take 2-3 seconds.
7. Avoid using momentum or swinging your body to lift the weight.
8. Keep your core tight and torso still throughout the movement.`,
  },
  {
    name: 'Tricep Rope Pushdowns',
    muscleGroup: 'Triceps',
    sets: 3,
    reps: '12-15',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/tricep-pushdown/800/450',
    videoUrl: 'https://www.youtube.com/embed/2-LAMcpzODU',
    instructions: `1. Attach a rope to a high pulley cable machine.
2. Stand facing the machine, feet shoulder-width apart, slight bend in knees.
3. Grip the rope with both hands, palms facing each other.
4. Keep your elbows tucked close to your sides — they should not move.
5. Pull the rope down by extending your forearms until your arms are fully extended.
6. At the bottom, spread the rope apart slightly to maximize tricep contraction.
7. Slowly return to the starting position with elbows bent to ~90 degrees.
8. Keep your core braced and avoid leaning forward excessively.`,
  },
  {
    name: 'Overhead Tricep Extension',
    muscleGroup: 'Triceps',
    sets: 3,
    reps: '10-12',
    restSeconds: 75,
    imageUrl: 'https://picsum.photos/seed/tricep-ext/800/450',
    videoUrl: 'https://www.youtube.com/embed/YbX7Wd8jQ-Q',
    instructions: `1. Stand or sit holding a single dumbbell with both hands, gripping under the top plate.
2. Raise the dumbbell overhead until your arms are fully extended.
3. Keep your upper arms close to your head, elbows pointing forward.
4. Slowly lower the dumbbell behind your head by bending at the elbows.
5. Lower until you feel a deep stretch in your triceps (forearms roughly parallel to floor).
6. Press back up to the starting position by extending your elbows.
7. Keep your core tight and avoid arching your lower back excessively.
8. Only your forearms should move — upper arms stay stationary.`,
  },
  {
    name: 'Cable Chest Flyes',
    muscleGroup: 'Chest',
    sets: 3,
    reps: '12-15',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/cable-flye/800/450',
    videoUrl: 'https://www.youtube.com/embed/taI4XduLpTk',
    instructions: `1. Set two cable pulleys to chest height and stand in the center.
2. Grab one handle in each hand with your palms facing each other.
3. Step forward one foot to brace yourself, arms extended out to the sides.
4. Slightly bend your elbows and keep them locked in this position.
5. Bring both hands together in front of your chest in an arc motion.
6. Squeeze your pecs hard when both hands meet in the center.
7. Slowly return your arms to the starting position — feel the stretch.
8. Focus on the chest doing the work, not your arms pulling.`,
  },
  {
    name: 'Dumbbell Shoulder Press',
    muscleGroup: 'Shoulders',
    sets: 3,
    reps: '10-12',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/db-shoulder/800/450',
    videoUrl: 'https://www.youtube.com/embed/qEwKCR5JCog',
    instructions: `1. Sit on a bench with back support, holding a dumbbell in each hand.
2. Start with dumbbells at shoulder height, palms facing forward.
3. Brace your core and keep your back pressed against the bench.
4. Press the dumbbells upward until arms are fully extended overhead.
5. Bring the dumbbells together slightly at the top but don't touch them.
6. Slowly lower back to the starting position — take 2-3 seconds on the way down.
7. Keep your head neutral and looking straight ahead.
8. Do not use momentum or arch your lower back to complete the rep.`,
  },

  // PULL DAY EXERCISES
  {
    name: 'Pull-ups',
    muscleGroup: 'Back',
    sets: 4,
    reps: '6-10',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/pullups/800/450',
    videoUrl: 'https://www.youtube.com/embed/eGo4IYlbE5g',
    instructions: `1. Hang from a pull-up bar with an overhand grip, hands slightly wider than shoulder width.
2. Engage your core and let your body hang fully — dead hang position.
3. Initiate the pull by depressing your shoulder blades (pull them down and together).
4. Pull your chest up toward the bar by driving your elbows down and back.
5. Continue until your chin is clearly over the bar, or your chest touches it.
6. Pause briefly at the top, squeezing your lats and back muscles.
7. Lower yourself slowly and with control back to the dead hang position.
8. Avoid kipping or swinging — use strict form for maximum back activation.`,
  },
  {
    name: 'Barbell Bent-Over Row',
    muscleGroup: 'Back',
    sets: 4,
    reps: '8-10',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/barbell-row/800/450',
    videoUrl: 'https://www.youtube.com/embed/9efgcAjQe7E',
    instructions: `1. Stand with feet shoulder-width apart, barbell on the floor in front of you.
2. Hinge at the hips until your torso is roughly parallel to the floor.
3. Grip the bar slightly wider than shoulder width with an overhand grip.
4. Keep your back flat, chest up, and knees slightly bent.
5. Pull the bar up toward your lower chest/upper abdomen by driving your elbows back.
6. Squeeze your shoulder blades together at the top of the movement.
7. Lower the bar back down in a controlled manner — resist gravity.
8. Keep your torso angle consistent — don't jerk your body to lift the weight.`,
  },
  {
    name: 'Seated Cable Row',
    muscleGroup: 'Back',
    sets: 3,
    reps: '10-12',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/cable-row/800/450',
    videoUrl: 'https://www.youtube.com/embed/GZbfZ033f74',
    instructions: `1. Sit at a cable row machine with feet on the footplates and knees slightly bent.
2. Reach forward to grab the handle, allowing your back to round slightly as you stretch.
3. Sit up tall, pulling your torso back to upright (do not lean back past vertical).
4. Drive your elbows back as you pull the handle to your abdomen.
5. Squeeze your shoulder blades together at the end of the movement.
6. Hold the contraction for a moment, then slowly extend your arms forward.
7. Feel the stretch in your lats and rhomboids as you return to the start.
8. Maintain a neutral spine throughout — avoid excessive rounding or hyperextension.`,
  },
  {
    name: 'Lat Pulldown',
    muscleGroup: 'Back',
    sets: 3,
    reps: '10-12',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/lat-pulldown/800/450',
    videoUrl: 'https://www.youtube.com/embed/CAwf7n6Luuc',
    instructions: `1. Sit at a lat pulldown machine and adjust the thigh pad to secure your legs.
2. Grip the bar wider than shoulder width with an overhand grip.
3. Slightly lean back (10-15 degrees) with your chest up.
4. Initiate the pull by depressing your shoulder blades.
5. Pull the bar down toward your upper chest by driving your elbows down and back.
6. Squeeze your lats hard when the bar reaches your chest.
7. Slowly allow the bar to rise back up — feel the stretch in your lats.
8. Avoid pulling behind your neck, as this can stress the cervical spine.`,
  },
  {
    name: 'Barbell Bicep Curls',
    muscleGroup: 'Biceps',
    sets: 3,
    reps: '10-12',
    restSeconds: 75,
    imageUrl: 'https://picsum.photos/seed/bicep-curl/800/450',
    videoUrl: 'https://www.youtube.com/embed/ykJmrZ5v0Oo',
    instructions: `1. Stand with feet shoulder-width apart, holding a barbell with an underhand grip.
2. Hands should be shoulder-width apart or slightly wider.
3. Keep your upper arms pinned to your sides — they should not move.
4. Curl the bar upward by flexing your biceps, rotating your forearms as you lift.
5. Bring the bar up until your forearms are vertical and biceps are fully contracted.
6. Squeeze hard at the top of the movement.
7. Slowly lower the bar back to the starting position — take 3 seconds on the way down.
8. Avoid swinging your body or using momentum to lift the weight.`,
  },
  {
    name: 'Hammer Curls',
    muscleGroup: 'Biceps',
    sets: 3,
    reps: '12-14',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/hammer-curl/800/450',
    videoUrl: 'https://www.youtube.com/embed/TwD-YGVP4Bk',
    instructions: `1. Stand holding a dumbbell in each hand with a neutral grip (palms facing your body).
2. Keep your upper arms stationary at your sides throughout the movement.
3. Curl one or both dumbbells upward toward your shoulder.
4. Keep the neutral grip throughout — do not rotate your wrists.
5. Squeeze at the top, feeling the contraction in your brachialis and biceps.
6. Lower the weight slowly back to the starting position.
7. This movement targets the brachialis and brachioradialis in addition to biceps.
8. Alternate arms or do both simultaneously — both methods are effective.`,
  },
  {
    name: 'Face Pulls',
    muscleGroup: 'Rear Delts',
    sets: 3,
    reps: '15-20',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/face-pulls/800/450',
    videoUrl: 'https://www.youtube.com/embed/rep-qVOkqgk',
    instructions: `1. Set a cable pulley to head height and attach a rope handle.
2. Grab the rope with both hands and step back to create tension.
3. Stand with feet shoulder-width apart and engage your core.
4. Pull the rope toward your face, aiming for your nose or forehead.
5. Flare your elbows out to the sides as you pull (elbows should be roughly shoulder height).
6. Pull the rope apart at the end of the movement, rotating your hands outward.
7. Hold the contracted position for a moment, feeling your rear delts work.
8. Slowly return to the starting position — control the movement both ways.`,
  },
  {
    name: 'Single-Arm Dumbbell Row',
    muscleGroup: 'Back',
    sets: 3,
    reps: '10-12',
    restSeconds: 75,
    imageUrl: 'https://picsum.photos/seed/db-row/800/450',
    videoUrl: 'https://www.youtube.com/embed/roCP6wCXPqo',
    instructions: `1. Place your right knee and right hand on a flat bench for support.
2. Keep your back flat and parallel to the floor.
3. Hold a dumbbell in your left hand with your arm hanging straight down.
4. Pull the dumbbell up toward your hip, driving your elbow straight up.
5. Keep the dumbbell close to your body throughout the movement.
6. Squeeze your lat at the top — hold for a count.
7. Lower the dumbbell slowly back to the starting position.
8. Complete all reps on one side before switching to the other arm.`,
  },

  // LEGS DAY EXERCISES
  {
    name: 'Barbell Back Squat',
    muscleGroup: 'Quads',
    sets: 4,
    reps: '6-8',
    restSeconds: 180,
    imageUrl: 'https://picsum.photos/seed/squat/800/450',
    videoUrl: 'https://www.youtube.com/embed/ultWZbUMPL8',
    instructions: `1. Set the barbell on a squat rack at shoulder height. Step under and position it across your upper traps.
2. Grip the bar slightly wider than shoulder width, hands behind the bar.
3. Unrack the bar by straightening your legs, then step back — feet shoulder-width apart, toes slightly out.
4. Take a deep breath into your belly, brace your core hard.
5. Initiate the squat by pushing your hips back and bending your knees simultaneously.
6. Descend until your thighs are at least parallel to the floor (or below if flexibility allows).
7. Drive through your heels to stand back up, keeping chest up and knees tracking over toes.
8. Exhale at the top. Keep your spine neutral throughout — no rounding.`,
  },
  {
    name: 'Romanian Deadlift',
    muscleGroup: 'Hamstrings',
    sets: 4,
    reps: '8-10',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/rdl/800/450',
    videoUrl: 'https://www.youtube.com/embed/JCXUYuzwNrM',
    instructions: `1. Stand holding a barbell or dumbbells at hip level, overhand grip, feet hip-width apart.
2. Keep a slight bend in your knees throughout — this is not a stiff-leg deadlift.
3. Initiate the movement by pushing your hips BACK (not bending your knees more).
4. Let the weight travel down along your legs — stay as close to your body as possible.
5. Continue until you feel a deep stretch in your hamstrings (usually around mid-shin).
6. Your back must remain flat — stop before it rounds.
7. Drive your hips forward to return to the starting position — squeeze your glutes at the top.
8. This is a hip hinge, not a squat. The motion comes from hip flexion, not knee bend.`,
  },
  {
    name: 'Leg Press',
    muscleGroup: 'Quads',
    sets: 3,
    reps: '10-15',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/leg-press/800/450',
    videoUrl: 'https://www.youtube.com/embed/IZxyjW7MPJQ',
    instructions: `1. Sit in the leg press machine with your back flat against the pad.
2. Place your feet shoulder-width apart on the platform, toes slightly outward.
3. Release the safety handles and lower the weight by bending your knees.
4. Lower until your knees form approximately a 90-degree angle.
5. Do not let your lower back peel off the seat at the bottom of the movement.
6. Press through your heels and the balls of your feet to extend your legs.
7. Stop just before your knees lock out fully at the top — maintain tension on the muscle.
8. Keep the movement controlled — do not bounce the weight at the bottom.`,
  },
  {
    name: 'Walking Lunges',
    muscleGroup: 'Quads',
    sets: 3,
    reps: '12 each leg',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/lunges/800/450',
    videoUrl: 'https://www.youtube.com/embed/L8fvypPrzzs',
    instructions: `1. Stand tall holding dumbbells at your sides or a barbell across your shoulders.
2. Take a large step forward with your right foot.
3. Lower your body until your right thigh is parallel to the floor.
4. Your rear (left) knee should hover just above the floor.
5. Keep your torso upright — do not lean forward.
6. Push through your right heel to bring your left foot forward into the next step.
7. Alternate legs as you walk forward across the floor.
8. Keep your core braced and gaze forward throughout the movement.`,
  },
  {
    name: 'Leg Curl',
    muscleGroup: 'Hamstrings',
    sets: 3,
    reps: '12-15',
    restSeconds: 75,
    imageUrl: 'https://picsum.photos/seed/leg-curl/800/450',
    videoUrl: 'https://www.youtube.com/embed/1Tq3QdYUuHs',
    instructions: `1. Lie face down on the leg curl machine, positioning the pad just above your heels.
2. Grip the handles for stability, keeping your hips pressed down.
3. Curl your legs up by flexing your hamstrings, bringing your heels toward your glutes.
4. Squeeze hard at the top of the contraction.
5. Slowly lower your legs back to the starting position — take 2-3 seconds.
6. Do not let your hips raise off the pad — this shifts work away from the hamstrings.
7. Keep your toes pointed (plantar flexed) for increased hamstring activation.
8. Full range of motion is key — lower completely between each rep.`,
  },
  {
    name: 'Calf Raises',
    muscleGroup: 'Calves',
    sets: 4,
    reps: '15-20',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/calf-raise/800/450',
    videoUrl: 'https://www.youtube.com/embed/-M4-G8p1fCI',
    instructions: `1. Stand on the edge of a step or calf raise platform, heels hanging off the edge.
2. Hold onto something for balance if needed.
3. Start in the bottom position with heels below the level of the step (full stretch).
4. Rise up onto your tiptoes as high as possible — squeeze hard at the top.
5. Hold the top position for 1-2 seconds to maximize the contraction.
6. Slowly lower your heels back down below the step level — full stretch.
7. The full range of motion (bottom stretch to top squeeze) is critical for calf development.
8. Do not bounce at the bottom — control the entire movement.`,
  },
  {
    name: 'Goblet Squat',
    muscleGroup: 'Quads',
    sets: 3,
    reps: '12-15',
    restSeconds: 75,
    imageUrl: 'https://picsum.photos/seed/goblet-squat/800/450',
    videoUrl: 'https://www.youtube.com/embed/MxsFDhcyFyE',
    instructions: `1. Hold a dumbbell or kettlebell vertically at chest height with both hands.
2. Stand with feet slightly wider than shoulder-width, toes pointed out 30-45 degrees.
3. Keep your chest tall and elbows inside your knees throughout the movement.
4. Push your knees out and squat down as deep as comfortable.
5. Aim to get your thighs at least parallel to the floor, or lower.
6. The goblet position helps keep your torso upright — use this to your advantage.
7. Drive through your heels and stand back up, squeezing your glutes at the top.
8. This is excellent for quad development and improving squat mobility.`,
  },
  {
    name: 'Hip Thrust',
    muscleGroup: 'Glutes',
    sets: 4,
    reps: '10-15',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/hip-thrust/800/450',
    videoUrl: 'https://www.youtube.com/embed/xDmFkJxPzeM',
    instructions: `1. Sit on the floor with your upper back against a bench, knees bent, feet flat.
2. Roll a barbell over your legs and position it across your hips (use a pad for comfort).
3. Brace your core and tuck your chin to your chest.
4. Drive through your heels and extend your hips upward by squeezing your glutes.
5. Push your hips up until your body forms a straight line from shoulders to knees.
6. Squeeze your glutes hard at the top — hold for 1-2 seconds.
7. Lower your hips back down, but don't let them fully touch the floor between reps.
8. Keep your feet flat and shins roughly vertical throughout the movement.`,
  },

  // PUSH B EXERCISES (different variations)
  {
    name: 'Dumbbell Chest Press',
    muscleGroup: 'Chest',
    sets: 4,
    reps: '10-12',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/db-chest-press/800/450',
    videoUrl: 'https://www.youtube.com/embed/VmB1G1K7v94',
    instructions: `1. Lie on a flat bench holding a dumbbell in each hand at chest level.
2. Palms should face your feet (forward), elbows at about 45-75 degrees from your torso.
3. Press the dumbbells upward and slightly inward until arms are nearly fully extended.
4. The dumbbells should almost touch at the top of the movement.
5. Slowly lower the dumbbells back down — go slightly lower than a barbell allows.
6. Feel the stretch across your chest at the bottom of the movement.
7. Keep your shoulder blades retracted and your back slightly arched.
8. The dumbbell press allows a greater range of motion than the barbell press.`,
  },
  {
    name: 'Pike Push-up',
    muscleGroup: 'Shoulders',
    sets: 3,
    reps: '12-15',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/pike-pushup/800/450',
    videoUrl: 'https://www.youtube.com/embed/x7_I5SUAd00',
    instructions: `1. Start in a push-up position, then walk your feet toward your hands.
2. Raise your hips up to form an inverted V-shape — like a downward dog yoga position.
3. Keep your arms and legs as straight as possible.
4. Bend your elbows and lower your head down toward the floor between your hands.
5. Lower until the top of your head almost touches the floor.
6. Push back up by extending your arms — focus on pushing through your shoulders.
7. This movement mimics the overhead press and targets the anterior and medial deltoids.
8. For more difficulty, elevate your feet on a bench or box.`,
  },
  {
    name: 'Close-Grip Bench Press',
    muscleGroup: 'Triceps',
    sets: 3,
    reps: '8-10',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/close-grip-bench/800/450',
    videoUrl: 'https://www.youtube.com/embed/nEF0bv2FW94',
    instructions: `1. Lie flat on a bench and grip the bar with hands about 12-16 inches apart (shoulder-width or closer).
2. Unrack the bar and hold it over your lower chest with arms extended.
3. Lower the bar slowly to your lower chest, keeping elbows tucked close to your body.
4. Do not flare your elbows out — keep them at 45 degrees or less from your torso.
5. Press the bar back up to full extension, squeezing your triceps at the top.
6. The narrow grip shifts emphasis from the chest to the triceps.
7. Maintain a strong, stable position with your shoulder blades retracted.
8. Use a spotter or lift conservatively when going heavy with this variation.`,
  },
  {
    name: 'Arnold Press',
    muscleGroup: 'Shoulders',
    sets: 3,
    reps: '10-12',
    restSeconds: 75,
    imageUrl: 'https://picsum.photos/seed/arnold-press/800/450',
    videoUrl: 'https://www.youtube.com/embed/6Z15_WdXmVw',
    instructions: `1. Sit on a bench holding two dumbbells at shoulder height, palms facing your face.
2. As you begin to press the dumbbells up, rotate your hands outward.
3. By the time your arms are extended overhead, palms should face forward.
4. Continue to press until arms are fully extended overhead.
5. Reverse the motion as you lower — rotate palms back toward your face.
6. Return to the starting position with dumbbells at shoulder height, palms facing you.
7. The rotation hits all three heads of the deltoid for complete shoulder development.
8. Use a controlled tempo — both the rotation and the press should be deliberate.`,
  },
  {
    name: 'Tricep Dips',
    muscleGroup: 'Triceps',
    sets: 3,
    reps: '10-15',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/dips/800/450',
    videoUrl: 'https://www.youtube.com/embed/0326dy_-CzM',
    instructions: `1. Grip parallel bars with arms fully extended, body hanging in the air.
2. Cross your feet or keep them hanging — whichever feels more stable.
3. Lean your torso slightly forward (10-15 degrees) to shift emphasis to the triceps.
4. Slowly lower your body by bending your elbows.
5. Lower until your upper arms are parallel to the floor or your shoulders are just below elbows.
6. Press through your palms to push your body back up to the starting position.
7. Straighten your arms fully at the top for maximum tricep contraction.
8. For added difficulty, add weight using a dip belt. For less, use an assisted dip machine.`,
  },

  // PULL B EXERCISES
  {
    name: 'Chin-ups',
    muscleGroup: 'Back',
    sets: 4,
    reps: '6-10',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/chinups/800/450',
    videoUrl: 'https://www.youtube.com/embed/brhRXlOhsAM',
    instructions: `1. Hang from a pull-up bar with an underhand (supinated) grip, hands shoulder-width apart.
2. Engage your core and hang in a dead hang position.
3. Begin the pull by squeezing your shoulder blades together and down.
4. Curl your body upward by bending your elbows and pulling your chest toward the bar.
5. Continue until your chin is over the bar or your chest touches it.
6. The underhand grip engages biceps more than the overhand pull-up.
7. Slowly lower back to the starting position — resist gravity all the way down.
8. Avoid using momentum — strict form builds more strength and muscle.`,
  },
  {
    name: 'T-Bar Row',
    muscleGroup: 'Back',
    sets: 4,
    reps: '8-10',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/tbar-row/800/450',
    videoUrl: 'https://www.youtube.com/embed/j3Igk5nyZE4',
    instructions: `1. Straddle a T-bar row machine or barbell in a corner, facing the weight.
2. Hinge at the hips with knees slightly bent, back flat and chest over the bar.
3. Grip the handles or straddle a V-handle placed under the bar.
4. Keep your back flat throughout — do not round your lumbar spine.
5. Pull the weight up toward your chest/sternum by driving your elbows back.
6. Squeeze your shoulder blades together hard at the top.
7. Lower the weight with control back to the starting position.
8. Keep the weight close to your body throughout the movement for maximum lat engagement.`,
  },
  {
    name: 'Concentration Curl',
    muscleGroup: 'Biceps',
    sets: 3,
    reps: '12-15',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/concentration-curl/800/450',
    videoUrl: 'https://www.youtube.com/embed/Jvj2wV0vOYU',
    instructions: `1. Sit on a bench with your legs spread, holding a dumbbell in one hand.
2. Brace your elbow against the inside of your thigh for support.
3. Start with your arm fully extended, dumbbell hanging down.
4. Curl the weight upward toward your shoulder by flexing your bicep.
5. Keep your upper arm stationary — only the forearm should move.
6. Squeeze hard at the top of the contraction.
7. Slowly lower the dumbbell back to the starting position.
8. Complete all reps on one arm before switching to the other.`,
  },
  {
    name: 'Meadows Row',
    muscleGroup: 'Back',
    sets: 3,
    reps: '10-12',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/meadows-row/800/450',
    videoUrl: 'https://www.youtube.com/embed/LDWBhuDUxjQ',
    instructions: `1. Stand perpendicular to a barbell loaded with weight at the end (landmine style).
2. Plant your foot closest to the bar for stability, hinge forward at the hips.
3. Grab the loaded end of the barbell with the hand furthest from the bar.
4. Pull the bar up and toward your hip in a rowing motion.
5. Drive your elbow back and up — almost like you're starting a lawnmower.
6. Squeeze your lat hard at the top of the movement.
7. Lower the bar back down with control.
8. This row variation creates a unique line of pull that targets the lat and upper back effectively.`,
  },
  {
    name: 'Incline Dumbbell Curl',
    muscleGroup: 'Biceps',
    sets: 3,
    reps: '12-15',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/incline-curl/800/450',
    videoUrl: 'https://www.youtube.com/embed/soxrZlIl35U',
    instructions: `1. Set an adjustable bench to 45-60 degrees incline. Sit back against it.
2. Hold a dumbbell in each hand, arms hanging straight down.
3. The incline position creates a greater stretch on the bicep long head.
4. Curl both dumbbells upward simultaneously, keeping elbows stationary.
5. Supinate (rotate outward) your wrists as you curl for maximum bicep contraction.
6. Squeeze hard at the top before slowly lowering back.
7. Do not swing your body or use momentum — the incline position prevents this naturally.
8. This variation targets the long head of the bicep for peak development.`,
  },

  // LEGS B EXERCISES
  {
    name: 'Front Squat',
    muscleGroup: 'Quads',
    sets: 4,
    reps: '6-8',
    restSeconds: 180,
    imageUrl: 'https://picsum.photos/seed/front-squat/800/450',
    videoUrl: 'https://www.youtube.com/embed/m4ytjZ5_Tqk',
    instructions: `1. Set a barbell in a squat rack at shoulder height.
2. Step under the bar and position it across the front of your shoulders (front rack position).
3. Keep elbows high and parallel to the floor — this maintains the bar position.
4. Unrack the bar, step back, and set your feet shoulder-width apart with toes out.
5. Take a deep breath, brace your core, and keep your torso very upright.
6. Squat down by bending at the hips and knees simultaneously.
7. The front loading naturally keeps you more upright, hitting quads more than back squats.
8. Drive straight up through your heels to return to standing.`,
  },
  {
    name: 'Sumo Deadlift',
    muscleGroup: 'Hamstrings',
    sets: 4,
    reps: '5-6',
    restSeconds: 180,
    imageUrl: 'https://picsum.photos/seed/sumo-deadlift/800/450',
    videoUrl: 'https://www.youtube.com/embed/Ml0SlEDivBY',
    instructions: `1. Approach the bar with feet in a wide stance (wider than shoulder-width), toes pointed out 45 degrees.
2. Squat down and grip the bar inside your legs with both hands.
3. Use an overhand or mixed grip (one hand over, one under).
4. Lower your hips until your thighs are roughly parallel to the floor.
5. Keep your chest up, back flat, and push your knees out over your toes.
6. Drive through your heels and push the floor away to initiate the lift.
7. Extend your hips and knees simultaneously as you stand.
8. Stand fully upright, squeeze glutes at the top, then lower with control.`,
  },
  {
    name: 'Hack Squat',
    muscleGroup: 'Quads',
    sets: 3,
    reps: '10-12',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/hack-squat/800/450',
    videoUrl: 'https://www.youtube.com/embed/0tn5K9NlCfo',
    instructions: `1. Position yourself in the hack squat machine with your back against the pad.
2. Place your feet shoulder-width apart on the platform, toes slightly outward.
3. Release the safety handles and hold the machine handles.
4. Bend your knees and lower the sled slowly until thighs are below parallel.
5. Do not round your lower back or let your heels rise off the platform.
6. Drive through your heels to push the sled back up to the starting position.
7. Do not lock out your knees completely at the top — maintain muscle tension.
8. Placing feet lower on the platform increases quad activation.`,
  },
  {
    name: 'Nordic Hamstring Curl',
    muscleGroup: 'Hamstrings',
    sets: 3,
    reps: '6-10',
    restSeconds: 120,
    imageUrl: 'https://picsum.photos/seed/nordic-curl/800/450',
    videoUrl: 'https://www.youtube.com/embed/d1oO-sGcBAs',
    instructions: `1. Kneel on a mat and have a partner hold your ankles (or secure feet under a bar).
2. Cross your arms over your chest or hold them behind your back.
3. Slowly lower your body forward toward the floor by extending at the knees.
4. Your hamstrings control the descent — lower as slowly as possible.
5. When you can no longer hold, place your hands down to catch yourself.
6. Use your hands to push yourself back up to the starting kneeling position.
7. This is an extremely challenging exercise — do not be discouraged by limited range at first.
8. Focus on the eccentric (lowering) phase — this is where the most benefit occurs.`,
  },
  {
    name: 'Seated Calf Raises',
    muscleGroup: 'Calves',
    sets: 4,
    reps: '15-20',
    restSeconds: 60,
    imageUrl: 'https://picsum.photos/seed/seated-calf/800/450',
    videoUrl: 'https://www.youtube.com/embed/JbyjNymZOt0',
    instructions: `1. Sit on a calf raise machine with the pad resting on your lower thighs just above the knee.
2. Place the balls of your feet on the footrest, heels hanging off.
3. Start with heels lowered as far as possible for a full stretch.
4. Raise your heels as high as possible by pointing your toes down.
5. Squeeze your calves hard at the top — hold for 1-2 seconds.
6. Slowly lower back to the stretched position.
7. The seated position targets the soleus more than the gastrocnemius.
8. For complete calf development, include both seated and standing calf raises in your training.`,
  },
  {
    name: 'Bulgarian Split Squat',
    muscleGroup: 'Quads',
    sets: 3,
    reps: '10-12 each',
    restSeconds: 90,
    imageUrl: 'https://picsum.photos/seed/split-squat/800/450',
    videoUrl: 'https://www.youtube.com/embed/vNn1pqaSOjs',
    instructions: `1. Stand about 2-3 feet in front of a bench, holding dumbbells at your sides.
2. Reach one foot back and place the top of your foot on the bench.
3. Your front foot should be far enough forward that your knee stays over your ankle.
4. Stand tall with a slight forward lean from the hips.
5. Lower your back knee toward the floor by bending your front knee.
6. Descend until your front thigh is parallel to the floor.
7. Push through your front heel to return to the starting position.
8. Complete all reps on one leg before switching. This hits quads, glutes, and hip flexors.`,
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Clean existing data
  await prisma.userProgress.deleteMany();
  await prisma.workoutDayExercise.deleteMany();
  await prisma.workoutDay.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.userPlan.deleteMany();
  await prisma.workoutPlan.deleteMany();

  // Create all exercises
  console.log('Creating exercises...');
  const createdExercises = {};
  for (const ex of exercises) {
    const created = await prisma.exercise.create({ data: ex });
    createdExercises[ex.name] = created;
  }

  // Create PPL workout plan
  console.log('Creating PPL workout plan...');
  const pplPlan = await prisma.workoutPlan.create({
    data: {
      name: 'Push Pull Legs (PPL)',
      description: 'A 6-day Push/Pull/Legs split designed for intermediate lifters. Trains each muscle group twice per week for maximum hypertrophy.',
      durationWeeks: 52,
    },
  });

  // Define workout days for PPL
  const workoutDaysData = [
    {
      dayNumber: 1,
      name: 'Push A — Chest, Shoulders & Triceps',
      muscleGroups: 'Chest,Shoulders,Triceps',
      estimatedMins: 75,
      difficulty: 'Intermediate',
      exercises: [
        { name: 'Barbell Bench Press', order: 1 },
        { name: 'Incline Dumbbell Press', order: 2 },
        { name: 'Overhead Press', order: 3 },
        { name: 'Lateral Raises', order: 4 },
        { name: 'Cable Chest Flyes', order: 5 },
        { name: 'Tricep Rope Pushdowns', order: 6 },
        { name: 'Overhead Tricep Extension', order: 7 },
      ],
    },
    {
      dayNumber: 2,
      name: 'Pull A — Back & Biceps',
      muscleGroups: 'Back,Biceps,Rear Delts',
      estimatedMins: 70,
      difficulty: 'Intermediate',
      exercises: [
        { name: 'Pull-ups', order: 1 },
        { name: 'Barbell Bent-Over Row', order: 2 },
        { name: 'Seated Cable Row', order: 3 },
        { name: 'Lat Pulldown', order: 4 },
        { name: 'Face Pulls', order: 5 },
        { name: 'Barbell Bicep Curls', order: 6 },
        { name: 'Hammer Curls', order: 7 },
      ],
    },
    {
      dayNumber: 3,
      name: 'Legs A — Quads, Hamstrings & Calves',
      muscleGroups: 'Quads,Hamstrings,Calves,Glutes',
      estimatedMins: 80,
      difficulty: 'Intermediate',
      exercises: [
        { name: 'Barbell Back Squat', order: 1 },
        { name: 'Romanian Deadlift', order: 2 },
        { name: 'Leg Press', order: 3 },
        { name: 'Walking Lunges', order: 4 },
        { name: 'Leg Curl', order: 5 },
        { name: 'Calf Raises', order: 6 },
        { name: 'Hip Thrust', order: 7 },
      ],
    },
    {
      dayNumber: 4,
      name: 'Push B — Chest, Shoulders & Triceps',
      muscleGroups: 'Chest,Shoulders,Triceps',
      estimatedMins: 70,
      difficulty: 'Intermediate',
      exercises: [
        { name: 'Dumbbell Chest Press', order: 1 },
        { name: 'Arnold Press', order: 2 },
        { name: 'Incline Dumbbell Press', order: 3 },
        { name: 'Lateral Raises', order: 4 },
        { name: 'Close-Grip Bench Press', order: 5 },
        { name: 'Tricep Dips', order: 6 },
        { name: 'Pike Push-up', order: 7 },
      ],
    },
    {
      dayNumber: 5,
      name: 'Pull B — Back & Biceps',
      muscleGroups: 'Back,Biceps,Rear Delts',
      estimatedMins: 70,
      difficulty: 'Intermediate',
      exercises: [
        { name: 'Chin-ups', order: 1 },
        { name: 'T-Bar Row', order: 2 },
        { name: 'Single-Arm Dumbbell Row', order: 3 },
        { name: 'Meadows Row', order: 4 },
        { name: 'Face Pulls', order: 5 },
        { name: 'Incline Dumbbell Curl', order: 6 },
        { name: 'Concentration Curl', order: 7 },
      ],
    },
    {
      dayNumber: 6,
      name: 'Legs B — Quads, Hamstrings & Calves',
      muscleGroups: 'Quads,Hamstrings,Calves,Glutes',
      estimatedMins: 80,
      difficulty: 'Intermediate',
      exercises: [
        { name: 'Front Squat', order: 1 },
        { name: 'Sumo Deadlift', order: 2 },
        { name: 'Hack Squat', order: 3 },
        { name: 'Bulgarian Split Squat', order: 4 },
        { name: 'Nordic Hamstring Curl', order: 5 },
        { name: 'Goblet Squat', order: 6 },
        { name: 'Seated Calf Raises', order: 7 },
      ],
    },
    {
      dayNumber: 7,
      name: 'Rest Day',
      muscleGroups: 'Rest',
      estimatedMins: 0,
      difficulty: 'Easy',
      exercises: [],
    },
  ];

  console.log('Creating workout days and exercises...');
  const createdWorkoutDays = [];
  for (const dayData of workoutDaysData) {
    const { exercises: dayExercises, ...dayFields } = dayData;
    const workoutDay = await prisma.workoutDay.create({
      data: {
        ...dayFields,
        planId: pplPlan.id,
      },
    });
    createdWorkoutDays.push(workoutDay);

    for (const ex of dayExercises) {
      await prisma.workoutDayExercise.create({
        data: {
          workoutDayId: workoutDay.id,
          exerciseId: createdExercises[ex.name].id,
          order: ex.order,
        },
      });
    }
  }

  console.log('✅ Database seeded successfully!');
  console.log(`   - ${exercises.length} exercises created`);
  console.log(`   - 1 workout plan created: "${pplPlan.name}"`);
  console.log(`   - ${workoutDaysData.length} workout days created`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
