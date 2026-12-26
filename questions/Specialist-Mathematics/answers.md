# Specialist Mathematics — Answers

Questions: [questions.md](questions.md). Answer numbers match question numbers.

## VCE Units 1 & 2

### Logic and proof

#### Propositional logic and truth tables

**A1.** D. 17 is a multiple of 4.
<!-- id: vce-spec12-pl-1 -->

Explanation: A statement is a sentence that is definitely true or false. '17 is a multiple of 4' is false, but it is still a statement. x + 3 = 7 depends on the value of x, and the other two are a command and a question.

**A2.** B. q → p
<!-- id: vce-spec12-pl-2 -->

Explanation: 'A only if B' means A ⇒ B, so the statement is q → p. The tempting choice p → q reads 'if it rains then I carry an umbrella', which is the converse.

**A3.** A. q → p
<!-- id: vce-spec12-pl-3 -->

Explanation: q → p is T → F, which is false. p → q is true because p is false, ¬p ∧ q is T ∧ T = T, and p ∨ q is true.

**A4.** C. ¬p ∧ ¬q
<!-- id: vce-spec12-pl-4 -->

Explanation: By De Morgan's law, negating an 'or' gives an 'and' of the negations: ¬(p ∨ q) ≡ ¬p ∧ ¬q. The choice ¬p ∨ ¬q is equivalent to ¬(p ∧ q) instead.

**A5.** B. If a number is not divisible by 3 then it is not divisible by 6.
<!-- id: vce-spec12-pl-5 -->

Explanation: The contrapositive of p → q is ¬q → ¬p: 'not divisible by 3' implies 'not divisible by 6'. The first option is the converse and the third is the inverse.

**A6.** A. At least one student in the class did not pass the test.
<!-- id: vce-spec12-pl-6 -->

Explanation: The negation of 'for all' is 'there exists one that fails'. 'No student passed' is too strong, since the original is false as soon as a single student fails.

**A7.** C. ∃n ∈ ℤ, n² ≤ n
<!-- id: vce-spec12-pl-7 -->

Explanation: Negating ∀ gives ∃, and negating > gives ≤. So the negation is ∃n ∈ ℤ, n² ≤ n (true, for example n = 0 or n = 1). Using < instead of ≤ forgets the equality case.

**A8.** D. (p ∧ q) → p
<!-- id: vce-spec12-pl-8 -->

Explanation: If p ∧ q is true then p is certainly true, so (p ∧ q) → p is never false. The others fail: (p ∨ q) → p fails for p = F, q = T; p → (p ∧ q) fails for p = T, q = F; (p → q) → p fails for p = F.

**A9.** A. Exactly one of p and q is true
<!-- id: vce-spec12-pl-9 -->

Explanation: p ∨ q rules out both false, and ¬(p ∧ q) rules out both true, leaving exactly one true. 'At least one' is only the p ∨ q part and wrongly includes both true.

**A10.** B. If x² > 9 then x > 3, which is false
<!-- id: vce-spec12-pl-10 -->

Explanation: The converse swaps hypothesis and conclusion: 'If x² > 9 then x > 3'. It is false: x = −4 gives x² = 16 > 9 but x < 3. The first option is the inverse (also false), and the third is the contrapositive (which is true).

**A11.** C. ¬q → ¬p
<!-- id: vce-spec12-pl-11 -->

Explanation: An implication is equivalent to its contrapositive ¬q → ¬p. The converse q → p and the inverse ¬p → ¬q are not equivalent to it, and p ∧ ¬q is its negation.

**A12.** D. ∀n ∈ ℤ, n² ≥ n
<!-- id: vce-spec12-pl-12 -->

Explanation: For integers, n² − n = n(n − 1) is a product of consecutive integers and is never negative, so n² ≥ n always. The first fails at x = 0, and the second and third have no solutions.

**A13.** p ∧ q column: T, T, F, F, F, F, F, F [1]. (p ∧ q) → r column: T, F, T, T, T, T, T, T [1]. The statement is false only when p and q are true and r is false [1].
<!-- id: vce-spec12-pl-13 -->

Explanation: One mark for the p ∧ q column, one for the full implication column with F only in row TTF, and one for stating when it's false. Marking FFF or FTF as false misreads the rule that a false antecedent makes an implication true.

**A14.** For (p, q) = TT, TF, FT, FF: ¬(p ∧ q) takes values F, T, T, T [1]. ¬p ∨ ¬q takes values F, T, T, T. The columns are identical, so the statements are logically equivalent [1].
<!-- id: vce-spec12-pl-14 -->

Explanation: First mark: a correct ¬(p ∧ q) column. Second mark: a matching ¬p ∨ ¬q column, with the conclusion that identical columns mean equivalence. Showing the columns without stating the conclusion loses the second mark.

**A15.** Contrapositive: If a quadrilateral is not a rectangle, then it is not a square [1]. Converse: If a quadrilateral is a rectangle, then it is a square. This is false, since a 2 cm by 3 cm rectangle is not a square [1].
<!-- id: vce-spec12-pl-15 -->

Explanation: One mark for the contrapositive, negating and swapping both parts. One for the converse with a specific counterexample showing it's false. Writing the inverse ('if not a square then not a rectangle') instead of the contrapositive is the common mix-up.

**A16.** Negation: there exists a real x such that x² − 4x + 3 ≤ 0 [1]. Take x = 2: 4 − 8 + 3 = −1 ≤ 0, so the negation is true (and the original statement is false) [1].
<!-- id: vce-spec12-pl-16 -->

Explanation: First mark: the negation swaps 'for every' to 'there exists' and > to ≤. Second mark: a value such as x = 2 that satisfies it. Negating only the inequality, while keeping 'for every', loses the first mark.

**A17.** Since p → q ≡ ¬p ∨ q, the statement is (¬p ∨ q) ∧ (p ∧ ¬q) [1]. Now (¬p ∨ q) ∧ p ≡ (¬p ∧ p) ∨ (q ∧ p) ≡ F ∨ (p ∧ q) ≡ p ∧ q [1]. Then (p ∧ q) ∧ ¬q ≡ p ∧ (q ∧ ¬q) ≡ p ∧ F ≡ F, so the statement is always false, a contradiction [1].
<!-- id: vce-spec12-pl-17 -->

Explanation: One mark per step: rewrite p → q as ¬p ∨ q, simplify the conjunction with p to p ∧ q, and reduce (p ∧ q) ∧ ¬q to F. A truth table instead of equivalences doesn't follow the instruction.

**A18.** If x > 2 then x is positive and x² > 2x > 4, so p → q is true [1]. For q → p take x = −3: x² = 9 > 4 but x > 2 is false, so q → p is false [1]. Since one direction fails, p ↔ q is not true for all real x [1].
<!-- id: vce-spec12-pl-18 -->

Explanation: One mark for a valid argument that x > 2 gives x² > 4, one for a negative counterexample such as x = −3, and one for concluding the biconditional fails. Testing a few positive values isn't a proof of p → q.

**A19.** (x is even → x² is even) ∧ (x² is even → x is even) [1].
<!-- id: vce-spec12-pl-19 -->

Explanation: The mark needs both conditionals joined by ∧, one in each direction. Writing only one direction describes 'if', not 'if and only if'.

**A20.** D. p → q and p ∧ ¬q
<!-- id: vce-spec12-pl-20 -->

Explanation: An implication p → q is false only when p is true and q is false, so its negation is exactly p ∧ ¬q. The tempting choice ¬p ∨ q is logically equivalent to p → q, not its negation, while q → p and ¬p → ¬q are the converse and inverse.

**A21.** A. p ∧ ¬q
<!-- id: vce-spec12-pl-21 -->

Explanation: The word 'but' joins two claims that must both hold, so it is treated as AND: p ∧ ¬q. The tempting choice p → ¬q is a conditional, which would be true whenever the library is closed, so it does not capture the claim that both parts are the case.

**A22.** A. If 12 is not divisible by 4, then 12 is not even.
<!-- id: vce-spec12-pl-22 -->

Explanation: The inverse of p → q is ¬p → ¬q, so negate both parts and keep their order: 'If 12 is not divisible by 4, then 12 is not even.' The tempting third choice negates and reverses the parts, which gives the contrapositive rather than the inverse.

**A23.** B. (p → q) ∧ r
<!-- id: vce-spec12-pl-23 -->

Explanation: With p true and q false, p → q is false, so the conjunction (p → q) ∧ r is false even though r is true. The others are true: p ∨ r is true, ¬q ∧ r is T ∧ T, and q → r is F → T, which is true. The tempting choice q → r is wrongly rejected by treating a false antecedent as making the implication false.

**A24.** (a) ¬(p ∧ q) [1] (b) q → p [1]
<!-- id: vce-spec12-pl-24 -->

Explanation: For (a), negate the whole conjunction rather than one part, giving ¬(p ∧ q). For (b), 'A only if B' means A → B, so 'plays in the orchestra only if she studies music' is q → p. The common error is to write p → q for (b), which says that studying music guarantees orchestra membership.

**A25.** Converse: 'If all of the angles of a triangle are 60°, then the triangle is equilateral'; this is true. [1] Contrapositive: 'If a triangle does not have all angles equal to 60°, then it is not equilateral'; this is true. [1]
<!-- id: vce-spec12-pl-25 -->

Explanation: The converse swaps the two parts, and it is true because a triangle whose angles are all 60° is equiangular and therefore equilateral. The contrapositive negates and swaps the parts, and it is true because it is logically equivalent to the original true statement. Reversing without negating, or negating without reversing, produces the converse or inverse instead.

**A26.** An implication is false only when its antecedent is true and its consequent is false [1]. Suppose the whole statement is false: then (p → q) ∧ (q → r) is true and p → r is false [1]. p → r false forces p = T and r = F; then p → q true forces q = T [1]. But then q → r is T → F, which is false, contradicting the antecedent being true. So the statement can never be false and is a tautology [1].
<!-- id: vce-spec12-pl-c1 -->

Explanation: Four marks: state when an implication is false, assume the whole statement is false, deduce p = T, r = F and then q = T, and reach the contradiction with q → r. A full eight-row table ignores the instruction.

#### Boolean algebra and logic circuits

**A27.** C. x
<!-- id: vce-spec12-ba-1 -->

Explanation: By absorption, x + x·y = x·(1 + y) = x·1 = x. The tempting answer x + y comes from wrongly dropping the x in the product.

**A28.** A. x
<!-- id: vce-spec12-ba-2 -->

Explanation: Using the distributive law, (x + y)·(x + ¬y) = x + y·¬y = x + 0 = x, because y·¬y = 0.

**A29.** D. ¬x + y
<!-- id: vce-spec12-ba-3 -->

Explanation: De Morgan: ¬(x·¬y) = ¬x + ¬(¬y) = ¬x + y. Forgetting that ¬¬y = y gives the tempting ¬x + ¬y.

**A30.** B. NAND
<!-- id: vce-spec12-ba-4 -->

Explanation: A NAND gate is an AND gate followed by NOT, so its output is 0 only when both inputs are 1. An AND gate has output 1 in that case, and a NOR gate has output 0 whenever at least one input is 1.

**A31.** C. (x + y)·(x + z)
<!-- id: vce-spec12-ba-5 -->

Explanation: OR distributes over AND: x + y·z = (x + y)·(x + z). The other options are not equivalent; for example, with x = 1, y = 0, z = 0 the original is 1 but (x + y)·z = 0.

**A32.** A. x + y
<!-- id: vce-spec12-ba-6 -->

Explanation: x·y + x·¬y = x·(y + ¬y) = x, so the expression is x + ¬x·y = (x + ¬x)·(x + y) = x + y.

**A33.** B. x·y + z
<!-- id: vce-spec12-ba-7 -->

Explanation: Series switches act as AND, giving x·y, and a parallel branch acts as OR, so the circuit conducts when x·y + z = 1. Option A would put z in series instead of in parallel.

**A34.** D. ¬x·y + x·¬y
<!-- id: vce-spec12-ba-8 -->

Explanation: The output is 1 for (x, y) = (0, 1) and (1, 0), which gives ¬x·y + x·¬y. Option C is 1 when the values are the same, and x + y is also 1 when both are 1.

**A35.** A. 32
<!-- id: vce-spec12-ba-9 -->

Explanation: Each variable can be 0 or 1 independently, so there are 2⁵ = 32 rows. The answer 16 is the number of rows for four variables.

**A36.** C. x·y
<!-- id: vce-spec12-ba-10 -->

Explanation: Distribute: (x + ¬y)·y = x·y + ¬y·y = x·y + 0 = x·y.

**A37.** B. x·¬y
<!-- id: vce-spec12-ba-11 -->

Explanation: De Morgan: ¬(¬x + y) = ¬(¬x)·¬y = x·¬y. Keeping ¬x instead of x gives the tempting ¬x·¬y.

**A38.** D. ¬x
<!-- id: vce-spec12-ba-12 -->

Explanation: NAND(x, x) = ¬(x·x) = ¬x, so a NAND gate with tied inputs acts as a NOT gate.

**A39.** Factor out x: x·(y + ¬y·z) [1]. Use the distributive law: y + ¬y·z = (y + ¬y)·(y + z) = 1·(y + z) = y + z [1]. So the expression equals x·(y + z) = x·y + x·z [1].
<!-- id: vce-spec12-ba-13 -->

Explanation: One mark for factoring out x, one for simplifying y + ¬y·z to y + z using the distributive law, and one for the final x·y + x·z. Dropping the ¬y term without justification loses the middle mark.

**A40.** By De Morgan, ¬(x·y) = ¬x + ¬y, so the expression is (x + y)·(¬x + ¬y) [1]. Expanding: x·¬x + x·¬y + y·¬x + y·¬y = 0 + x·¬y + ¬x·y + 0 = x·¬y + ¬x·y [1].
<!-- id: vce-spec12-ba-14 -->

Explanation: First mark: apply De Morgan to get (x + y)·(¬x + ¬y). Second mark: expand and remove the zero terms, giving x·¬y + ¬x·y. Writing ¬(x·y) = ¬x·¬y is the classic De Morgan error.

**A41.** Output = x·y + ¬(y + z) [1]. When x = y = z = 0: 0 + ¬(0) = 0 + 1 = 1 [1].
<!-- id: vce-spec12-ba-15 -->

Explanation: One mark for x·y + ¬(y + z), with the NOR shown as a negated OR. One for evaluating it as 1 at 0, 0, 0. Treating NOR as plain OR gives 0 and loses both marks.

**A42.** Sum of products: x·¬y·z + x·y·z [1]. Factor: x·z·(¬y + y) [1]. Since ¬y + y = 1, the output simplifies to x·z [1].
<!-- id: vce-spec12-ba-16 -->

Explanation: One mark for the sum of products x·¬y·z + x·y·z, one for factoring out x·z, and one for simplifying to x·z. Missing the ¬y in the first product gives the wrong expression from the start.

**A43.** Expression: x·y + ¬x·z [1]. When x = 1, ¬x = 0 so the expression reduces to y: current flows exactly when y is closed (z has no effect) [1].
<!-- id: vce-spec12-ba-17 -->

Explanation: First mark: series means AND and parallel means OR, giving x·y + ¬x·z. Second mark: with x = 1, only y matters. Saying z must also be closed ignores that ¬x is open.

**A44.** By De Morgan, x + y = ¬(¬x·¬y) [1]. A NAND gate with both inputs equal to a gives ¬a, so ¬x = NAND(x, x) and ¬y = NAND(y, y) [1]. Then x + y = NAND(NAND(x, x), NAND(y, y)), which uses only NAND gates [1].
<!-- id: vce-spec12-ba-18 -->

Explanation: One mark for De Morgan's form ¬(¬x·¬y), one for making NOT from a NAND with both inputs tied, and one for the full NAND-only construction. Using an extra OR or NOT gate breaks the 'NAND only' condition.

**A45.** x + 0 = x and y + 1 = 1, so the expression is x·1 = x [1].
<!-- id: vce-spec12-ba-19 -->

Explanation: The mark needs x + 0 = x and y + 1 = 1, giving x. Treating + as ordinary addition, so y + 1 isn't 1, is the usual slip.

**A46.** C. ¬(x + y)
<!-- id: vce-spec12-ba-20 -->

Explanation: A NOR gate is an OR gate followed by a NOT, so its output is ¬(x + y). The tempting choice ¬x + ¬y is a NAND gate, not a NOR gate; De Morgan shows it equals ¬(x·y).

**A47.** D. ¬x·y
<!-- id: vce-spec12-ba-21 -->

Explanation: De Morgan's law gives ¬(x + ¬y) = ¬x·¬(¬y) = ¬x·y. The tempting choice ¬x + y negates each part but keeps the OR; De Morgan also changes OR to AND.

**A48.** A. x
<!-- id: vce-spec12-ba-22 -->

Explanation: Factor out x: x·(y + ¬y) = x·1 = x. The tempting choice x + y comes from treating the two products as unrelated terms, but the two cases y and ¬y together cover every possibility once x is true.

**A49.** Expanding gives x·¬x + x·z + y·¬x + y·z = 0 + x·z + ¬x·y + y·z. [1] The term y·z is absorbed because y·z = x·y·z + ¬x·y·z, and x·y·z is absorbed by x·z while ¬x·y·z is absorbed by ¬x·y. Hence the output simplifies to x·z + ¬x·y. [1] When x = 1, y = 0 and z = 0: (1 + 0)·(0 + 0) = 0. [1]
<!-- id: vce-spec12-ba-23 -->

Explanation: The Boolean expression is equivalent to x·z + ¬x·y, a sum of two products. Checking the original form with x = 1, y = 0 and z = 0 gives 1·0 = 0. A common error is to leave the third product y·z in the simplified expression; it is redundant because every case it covers is already covered by x·z or ¬x·y.

**A50.** x·y + x·¬y = x·(y + ¬y) = x·1 = x. [1] So the expression becomes x + ¬x·z. [1] Using the distributive law, x + ¬x·z = (x + ¬x)·(x + z) = 1·(x + z) = x + z. [1]
<!-- id: vce-spec12-ba-24 -->

Explanation: The two terms containing x combine because y + ¬y = 1, and then the distributive law removes the ¬x·z term by absorption. Stopping at x + ¬x·z is the tempting error: it is equivalent to the answer but is not fully simplified, because the case split on x shows the output is x + z.

**A51.** Regroup as (y + x)·(y + ¬x) [1]. This equals y + x·¬x = y + 0 = y [1].
<!-- id: vce-spec12-ba-25 -->

Explanation: Using the distributive law in reverse, (y + x)·(y + ¬x) = y + x·¬x, and x·¬x = 0, so the expression is y. Expanding all four products also works: x·¬x = 0 and the remaining terms x·y + ¬x·y + y simplify to y. A common error is to expand as x·¬x + y·y = y without accounting for the cross terms, which happens to give the right result here only because those terms are absorbed.

**A52.** Write y·z = y·z·(x + ¬x) = x·y·z + ¬x·y·z [1]. Then x·y + x·y·z = x·y·(1 + z) = x·y [1]. Also ¬x·z + ¬x·y·z = ¬x·z·(1 + y) = ¬x·z [1]. Hence the left side equals x·y + ¬x·z [1].
<!-- id: vce-spec12-ba-c1 -->

Explanation: One mark per step: expand y·z with (x + ¬x), absorb x·y·z into x·y, absorb ¬x·y·z into ¬x·z, and conclude. Asserting the result from a truth table doesn't 'show' it algebraically.

#### Direct proof and counterexamples

**A53.** B. Let the integers be 2m + 1 and 2n + 1 for integers m and n
<!-- id: vce-spec12-dp-1 -->

Explanation: Two arbitrary odd integers need independent integers m and n: 2m + 1 and 2n + 1. Using the same letter forces the two integers to be equal or consecutive odd numbers, which loses generality.

**A54.** D. n² + n
<!-- id: vce-spec12-dp-2 -->

Explanation: n² + n = n(n + 1) is a product of consecutive integers, so one factor is even. n² + 1 is odd when n is even, for example n = 2 gives 5.

**A55.** A. x = 1/2
<!-- id: vce-spec12-dp-3 -->

Explanation: For x = 1/2, x² = 1/4, which is not greater than 1/2. For x = 2, −1 and 5 the inequality x² > x holds, so they do not disprove the claim.

**A56.** C. Checking a few examples does not prove a statement for all integers
<!-- id: vce-spec12-dp-4 -->

Explanation: Examples can suggest a statement but cannot prove it for all n; a general argument such as n² + n = n(n + 1) is needed. The statement itself is true, and 3² + 3 = 12 is even.

**A57.** D. (a − b)² ≥ 0 for all real a, b
<!-- id: vce-spec12-dp-5 -->

Explanation: Since a² − 2ab + b² = (a − b)² ≥ 0, rearranging gives a² + b² ≥ 2ab. Using (a + b)² ≥ 0 only gives a² + b² ≥ −2ab.

**A58.** B. n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which is odd
<!-- id: vce-spec12-dp-6 -->

Explanation: (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which has the form 2m + 1 with m an integer. The last option has the right expansion but a wrong conclusion, since 4(k² + k) + 1 is odd.

**A59.** C. n = 40
<!-- id: vce-spec12-dp-7 -->

Explanation: For n = 40, 1600 + 40 + 41 = 1681 = 41², which is not prime. For n = 1, 10 and 5 the values 43, 151 and 71 are all prime.

**A60.** A. Both P ⇒ Q and Q ⇒ P
<!-- id: vce-spec12-dp-8 -->

Explanation: A biconditional needs both directions. A statement and its contrapositive are equivalent, so proving both gives only one direction of the biconditional.

**A61.** B. n is divisible by 3
<!-- id: vce-spec12-dp-9 -->

Explanation: Write n = 6k = 3(2k), where 2k is an integer, so 3 | n. Taking n = 6 shows that divisibility by 12, 4 or 18 need not hold.

**A62.** D. a = 3, b = −3
<!-- id: vce-spec12-dp-10 -->

Explanation: A counterexample must satisfy the hypothesis but not the conclusion: 3² = (−3)² but 3 ≠ −3. The choice a = 4, b = 5 does not satisfy a² = b², so it is irrelevant.

**A63.** A. Multiply both sides by x, which is valid since x > 0, to obtain x² + 1 ≥ 2x
<!-- id: vce-spec12-dp-11 -->

Explanation: Multiplying by x > 0 preserves the inequality and gives x² − 2x + 1 ≥ 0, that is (x − 1)² ≥ 0. Substituting a single value proves nothing in general, and the direction of the inequality must not be reversed.

**A64.** C. The sum of two prime numbers is even
<!-- id: vce-spec12-dp-12 -->

Explanation: 2 + 3 = 5 is a counterexample, since the sum of two primes can be odd. The other three statements are true.

**A65.** Let the integers be n, n + 1 and n + 2, where n is an integer [1]. Their sum is n + (n + 1) + (n + 2) = 3n + 3 [1] = 3(n + 1). Since n + 1 is an integer, the sum is divisible by 3 [1].
<!-- id: vce-spec12-dp-13 -->

Explanation: One mark for letting the integers be n, n + 1 and n + 2, one for the sum 3n + 3, and one for factorising to 3(n + 1) with n + 1 an integer. Checking a few examples isn't a proof.

**A66.** Let the integers be 2m + 1 and 2n + 1, where m and n are integers [1]. Their product is (2m + 1)(2n + 1) = 4mn + 2m + 2n + 1 [1] = 2(2mn + m + n) + 1. Since 2mn + m + n is an integer, the product is odd [1].
<!-- id: vce-spec12-dp-14 -->

Explanation: One mark for writing the odd integers as 2m + 1 and 2n + 1 with different letters, one for expanding, and one for the 2(…) + 1 form. Using the same letter for both assumes they're equal.

**A67.** (a − b)² ≥ 0 for all real a and b, since a square is non-negative [1]. Expanding gives a² − 2ab + b² ≥ 0, so a² + b² ≥ 2ab [1].
<!-- id: vce-spec12-dp-15 -->

Explanation: First mark: start from (a − b)² ≥ 0. Second mark: expand and rearrange. Starting from the conclusion and working backwards without reversible steps is not a valid proof.

**A68.** Take n = 3 as a counterexample [1]. Then 2³ = 8 and 3² = 9, and 8 > 9 is false, so the statement is false [1].
<!-- id: vce-spec12-dp-16 -->

Explanation: One mark for a specific counterexample such as n = 3 (or n = 2 or 4 where equality or failure shows). One for showing the inequality fails. Giving an example where it holds doesn't disprove anything.

**A69.** Since a | b, b = am for some integer m, and since b | c, c = bk for some integer k [1]. Substituting, c = (am)k = a(mk) [1]. Since mk is an integer, a | c [1].
<!-- id: vce-spec12-dp-17 -->

Explanation: One mark for writing b = am and c = bk with integers m and k, one for substituting to c = a(mk), and one for noting mk is an integer. Using the same letter for both multipliers assumes too much.

**A70.** (⇒) If n is even then n = 2k, so n + 3 = 2k + 3 = 2(k + 1) + 1, which is odd [1]. (⇐) If n + 3 is odd then n + 3 = 2m + 1, so n = 2m − 2 = 2(m − 1), which is even. Both directions hold, so the statement is proved [1].
<!-- id: vce-spec12-dp-18 -->

Explanation: One mark per direction, each with algebra showing the parity. Proving only one direction misses half of 'if and only if'.

**A71.** The direction x² = 9 ⇒ x = 3 is false: x = −3 satisfies x² = 9 but not x = 3, so it is a counterexample (only x = 3 ⇒ x² = 9 holds) [1].
<!-- id: vce-spec12-dp-19 -->

Explanation: The mark needs the counterexample x = −3, showing x² = 9 doesn't force x = 3. Saying the claim 'forgets negatives' without naming the failed direction is too vague.

**A72.** A. 2k
<!-- id: vce-spec12-dp-20 -->

Explanation: An even integer is a multiple of 2, so it has the form 2k for some integer k. The tempting choice 2k + 1 always gives an odd integer, k² is odd whenever k is odd, and k/2 is not an integer when k is odd.

**A73.** D. The sum is 2n + 1, which is odd for every integer n.
<!-- id: vce-spec12-dp-21 -->

Explanation: Adding gives n + (n + 1) = 2n + 1, and every integer of the form 2n + 1 is odd, so the sum is always odd. The tempting second choice misreads 2n + 1: when n is odd, 2n + 1 is still odd, not even. The sum is not 2n + 2 because that would be n + (n + 2).

**A74.** C. 2
<!-- id: vce-spec12-dp-22 -->

Explanation: 2 is prime and is even, so it disproves the claim. The tempting choice 9 is odd, and it is composite rather than prime, so it says nothing about the claim; 15 and 21 are also odd composites.

**A75.** A. n is odd
<!-- id: vce-spec12-dp-23 -->

Explanation: If n were even, n = 2k, then n² = 4k² would be even, so n² odd forces n to be odd. The tempting choice 'n is prime' fails because n = 9 is odd and 9² = 81 is odd, yet 9 is not prime; oddness says nothing about primality or sign.

**A76.** If n is even, write n = 2k. Then n² + n = 4k² + 2k = 2(2k² + k), which is even. [1] If n is odd, write n = 2k + 1. Then n² + n = (4k² + 4k + 1) + (2k + 1) = 4k² + 6k + 2 = 2(2k² + 3k + 1), which is even. [1] Every integer is either even or odd, so n² + n is even for every integer n. [1]
<!-- id: vce-spec12-dp-24 -->

Explanation: The two cases cover all integers, and in each case the expression factors as 2 times an integer. The tempting shortcut of checking a few values of n only tests those values and cannot establish the result for every integer. A common algebraic slip is to forget the middle term 2(2k)(1) when squaring 2k + 1.

**A77.** Take x = −2. [1] Then √(x²) = √((−2)²) = √4 = 2, but x = −2, so √(x²) ≠ x. [1]
<!-- id: vce-spec12-dp-25 -->

Explanation: The principal square root is never negative, so √(x²) = |x|, which equals x only when x ≥ 0. Any negative value of x is a counterexample; x = −2 is the simplest type of choice. Testing only positive values such as x = 3 would not disprove the statement.

**A78.** Let the integers be n, n + 1, n + 2 and n + 3. Pair the outer and inner terms: n(n + 3) = n² + 3n and (n + 1)(n + 2) = n² + 3n + 2 [1]. Let m = n² + 3n, so the product plus 1 is m(m + 2) + 1 [1] = m² + 2m + 1 = (m + 1)² [1]. Since m + 1 = n² + 3n + 1 is an integer, the expression is a perfect square, (n² + 3n + 1)² [1].
<!-- id: vce-spec12-dp-c1 -->

Explanation: Four marks: pair the outer and inner factors, substitute m = n² + 3n, recognise m² + 2m + 1 = (m + 1)², and conclude with an integer square. Expanding to a quartic without spotting the square usually stalls at one or two marks.

#### Proof by contrapositive and contradiction

**A79.** C. If n is odd then n² is odd
<!-- id: vce-spec12-cc-1 -->

Explanation: The contrapositive of p → q is ¬q → ¬p: 'n not even' implies 'n² not even', that is, if n is odd then n² is odd. The first option is the inverse and the second is the converse.

**A80.** B. √2 = a/b, where a and b are integers with no common factor and b ≠ 0
<!-- id: vce-spec12-cc-2 -->

Explanation: We assume the opposite of the claim, that √2 is rational, and write it in lowest terms a/b. Assuming √2 is irrational is just the claim itself, and a/b with both even is not in lowest terms.

**A81.** A. Prove the contrapositive: if n is not divisible by 3 then n² is not divisible by 3
<!-- id: vce-spec12-cc-3 -->

Explanation: Working directly from n² = 3k leads to n = √(3k), which is hard to use. The contrapositive starts from n = 3m + 1 or 3m + 2, which is easy to square.

**A82.** D. There are only finitely many prime numbers
<!-- id: vce-spec12-cc-4 -->

Explanation: The negation of 'infinitely many' is 'finitely many', so we assume a finite list of all primes p₁, p₂, …, pₙ and look for a contradiction.

**A83.** B. There is a largest even integer, N
<!-- id: vce-spec12-cc-5 -->

Explanation: The negation of 'there is no largest even integer' is 'there is a largest even integer', which we call N. The contradiction follows since N + 2 is even and larger.

**A84.** C. There exist integers a and b such that 12a + 18b = 1
<!-- id: vce-spec12-cc-6 -->

Explanation: The negation of 'no integer solutions' is 'there exist integers a and b with 12a + 18b = 1'. Then 6(2a + 3b) = 1, which is impossible because 1 is not divisible by 6.

**A85.** A. a² is a multiple of 3, so a is a multiple of 3
<!-- id: vce-spec12-cc-7 -->

Explanation: Since a² = 3b², a² is a multiple of 3, and because 3 is prime this means a is a multiple of 3. Writing a = 3k then leads to b² = 3k², so b is also a multiple of 3, giving the contradiction.

**A86.** D. If a < 5 and b < 5 then a + b < 10
<!-- id: vce-spec12-cc-8 -->

Explanation: The contrapositive negates and swaps: ¬(a ≥ 5 or b ≥ 5) is a < 5 and b < 5 (De Morgan), and ¬(a + b ≥ 10) is a + b < 10. 'Or' must become 'and'.

**A87.** C. P is true and Q is false
<!-- id: vce-spec12-cc-9 -->

Explanation: P ⇒ Q fails exactly when P is true and Q is false, so we assume P ∧ ¬Q and derive a contradiction.

**A88.** A. There is no rational number whose square is 3
<!-- id: vce-spec12-cc-10 -->

Explanation: Statements asserting that something does not exist, such as no rational square root of 3, suit contradiction: assume it exists and derive a falsehood. The others have straightforward direct proofs.

**A89.** D. r + s = t, where t is a rational number
<!-- id: vce-spec12-cc-11 -->

Explanation: We assume the conclusion is false: r + s is rational, say t. Then s = t − r is rational, contradicting that s is irrational.

**A90.** B. Prove Q ⇒ P
<!-- id: vce-spec12-cc-12 -->

Explanation: Q ⇒ P is the converse, which is not logically equivalent to P ⇒ Q. The contrapositive, contradiction and direct approaches are all valid.

**A91.** The contrapositive is: if n is odd then n² is odd [1]. Let n = 2k + 1; then n² = 4k² + 4k + 1 [1] = 2(2k² + 2k) + 1, which is odd. The contrapositive is true, so the original statement is true [1].
<!-- id: vce-spec12-cc-13 -->

Explanation: One mark for stating the contrapositive correctly, one for squaring 2k + 1, and one for showing the result is odd and concluding. Proving 'if n is even then n² is even' proves the converse instead.

**A92.** The contrapositive is: if m < 8 and n < 8 then m + n < 15 [1]. Since m and n are integers, m ≤ 7 and n ≤ 7, so m + n ≤ 14 < 15 [1].
<!-- id: vce-spec12-cc-14 -->

Explanation: First mark: the contrapositive with 'and' (De Morgan turns 'or' into 'and'). Second mark: m, n ≤ 7 gives m + n ≤ 14. Writing 'm < 8 or n < 8' negates the conclusion incorrectly.

**A93.** Assume √2 = a/b, where a and b are integers with no common factor [1]. Then a² = 2b², so a² is even and hence a is even [1]. Let a = 2k: 4k² = 2b², so b² = 2k², b² is even and b is even [1]. Then a and b share the factor 2, contradicting that they have no common factor. Hence √2 is irrational [1].
<!-- id: vce-spec12-cc-15 -->

Explanation: One mark each: assume √2 = a/b in lowest terms, deduce a is even, deduce b is even, and reach the contradiction. Omitting 'no common factor' at the start leaves nothing to contradict.

**A94.** Assume there are finitely many primes p₁, p₂, …, pₙ [1]. Let N = p₁p₂…pₙ + 1 [1]. N > 1, so N has a prime factor, which must be one of the pᵢ. Then pᵢ divides N and pᵢ divides p₁p₂…pₙ, so pᵢ divides their difference, 1 [1]. This is impossible, so there are infinitely many primes [1].
<!-- id: vce-spec12-cc-16 -->

Explanation: Award marks for assuming finitely many primes, forming N as their product plus 1, showing a prime would have to divide 1, and concluding. Claiming N must itself be prime is a common overstatement.

**A95.** Assume there is a largest even integer, N [1]. Then N + 2 is also an even integer [1]. But N + 2 > N, contradicting that N is the largest. Hence there is no largest even integer [1].
<!-- id: vce-spec12-cc-17 -->

Explanation: One mark for assuming a largest even integer N, one for N + 2 being even, and one for the contradiction. Arguing 'numbers go on forever' without the assumption isn't a proof by contradiction.

**A96.** Assume log₂3 = m/n, where m and n are positive integers [1]. Then 2^(m/n) = 3, so 2^m = 3^n [1]. The left side is even and the right side is odd, which is a contradiction, so log₂3 is irrational [1].
<!-- id: vce-spec12-cc-18 -->

Explanation: One mark for assuming log₂3 = m/n, one for rewriting as 2^m = 3^n, and one for the even-versus-odd contradiction. Forgetting that m and n must be positive weakens the parity argument.

**A97.** If x and y are both rational then xy is rational [1].
<!-- id: vce-spec12-cc-19 -->

Explanation: The mark needs both parts negated and swapped: if x and y are both rational, then xy is rational. Negating 'or' as 'or' instead of 'and' is the usual error.

**A98.** D. A triangle is equilateral and not all of its angles are 60°
<!-- id: vce-spec12-cc-20 -->

Explanation: An implication P → Q is false only when P is true and Q is false, so its negation is P ∧ ¬Q: a triangle is equilateral and not all of its angles are 60°. The tempting option that starts with not all of the angles being 60° is the contrapositive, which is logically equivalent to the original statement, not its negation.

**A99.** B. If at least one of p and q is even, then pq is even
<!-- id: vce-spec12-cc-21 -->

Explanation: The statement has the form P → Q with P: pq is odd and Q: both p and q are odd. Its contrapositive is ¬Q → ¬P: if at least one of p and q is even, then pq is even. The first option is the converse and the third is the inverse; even though both happen to be true here, neither is the contrapositive.

**A100.** C. 3n + 2 is even and n is odd
<!-- id: vce-spec12-cc-22 -->

Explanation: To prove P → Q by contradiction, assume P together with ¬Q: that 3n + 2 is even and n is odd. Writing n = 2k + 1 then gives 3n + 2 = 6k + 5, which is odd, a contradiction. The tempting choice 'n is odd' alone drops the hypothesis P, so it would not produce the required contradiction.

**A101.** C. If x is odd, then x is not a multiple of 6
<!-- id: vce-spec12-cc-23 -->

Explanation: The contrapositive of P → Q is ¬Q → ¬P: negate both parts and swap them, giving 'If x is odd, then x is not a multiple of 6'. The tempting first option is the converse, which swaps without negating, and the second is the inverse; neither is equivalent to the original in general.

**A102.** If f is not continuous at x = a, then f is not differentiable at x = a. [1]
<!-- id: vce-spec12-cc-24 -->

Explanation: A mark for negating both parts and reversing the order: 'not continuous' becomes the hypothesis and 'not differentiable' becomes the conclusion.

**A103.** The contrapositive is: if n is even, then 5n − 3 is odd. [1] Suppose n is even, so n = 2k for some integer k. [1] Then 5n − 3 = 10k − 3 = 2(5k − 2) + 1, which is odd. [1] Since the contrapositive is true, the original statement is true.
<!-- id: vce-spec12-cc-25 -->

Explanation: One mark for correctly stating the contrapositive, one for writing an even n as 2k and substituting, and one for showing 5n − 3 has the form 2m + 1 and concluding.

**A104.** Assume √2 + √3 = r, where r is rational (r > 0) [1]. Then √3 = r − √2, and squaring gives 3 = r² − 2r√2 + 2 [1]. So √2 = (r² − 1)/(2r), where r ≠ 0 since r > 0 [1]. The right side is rational, contradicting that √2 is irrational. Hence √2 + √3 is irrational [1].
<!-- id: vce-spec12-cc-c1 -->

Explanation: Four marks: assume the sum is rational, isolate and square, rearrange to express √2 as a rational expression with r ≠ 0, and state the contradiction. Squaring √2 + √3 directly without isolating a root makes the argument messier and often incomplete.

#### Mathematical induction

**A105.** A. Showing that both sides are equal when n = 1
<!-- id: vce-spec12-mi-1 -->

Explanation: The base case is the first value of n: here LHS = 1 and RHS = 1 × 2/2 = 1. Checking a few values is not a proof, and the assumption for n = k is the inductive hypothesis.

**A106.** C. 1³ + 2³ + … + k³ = k²(k + 1)²/4
<!-- id: vce-spec12-mi-2 -->

Explanation: The inductive hypothesis is the statement assumed true for n = k: substitute k for n on both sides. The first option is the statement to be proved for n = k + 1.

**A107.** D. 1 + 3 + … + (2k + 1) = (k + 1)²
<!-- id: vce-spec12-mi-3 -->

Explanation: The inductive step proves P(k + 1): the last term is 2(k + 1) − 1 = 2k + 1 and the right side is (k + 1)². The first option is the hypothesis itself.

**A108.** B. (k + 1)(k + 2)(2k + 3)/6
<!-- id: vce-spec12-mi-4 -->

Explanation: Factor out (k + 1): [k(2k + 1) + 6(k + 1)]/6 = (2k² + 7k + 6)/6 = (k + 2)(2k + 3)/6. This matches the formula with n = k + 1, since 2(k + 1) + 1 = 2k + 3.

**A109.** A. 5(5^k − 1) + 4
<!-- id: vce-spec12-mi-5 -->

Explanation: 5(5^k − 1) + 4 = 5^(k + 1) − 5 + 4 = 5^(k + 1) − 1, and both parts are divisible by 4 when 5^k − 1 is. The other expressions do not equal 5^(k + 1) − 1.

**A110.** C. If P(1) is true and P(k) ⇒ P(k + 1) for every integer k ≥ 1, then P(n) is true for all integers n ≥ 1
<!-- id: vce-spec12-mi-6 -->

Explanation: Both a true base case and a valid inductive step for all k are needed. The inductive step alone proves nothing, since P(k) ⇒ P(k + 1) can hold when P is false for every k.

**A111.** D. (3^(k + 1) − 1)/2
<!-- id: vce-spec12-mi-7 -->

Explanation: (3^k − 1)/2 + 3^k = (3^k − 1 + 2 × 3^k)/2 = (3 × 3^k − 1)/2 = (3^(k + 1) − 1)/2, which is the formula for n = k + 1.

**A112.** B. 2^(k + 1) = 2 × 2^k > 2k ≥ k + 1 since k ≥ 1, so 2^(k + 1) > k + 1
<!-- id: vce-spec12-mi-8 -->

Explanation: Doubling the hypothesis gives 2^(k + 1) > 2k, and 2k ≥ k + 1 because k ≥ 1. The other options use claims that are unjustified or false.

**A113.** D. 5
<!-- id: vce-spec12-mi-9 -->

Explanation: P(2): 4 > 4 is false, P(3): 8 > 9 is false and P(4): 16 > 16 is false, but P(5): 32 > 25 is true, and induction from n = 5 shows it stays true. So n₀ = 5.

**A114.** A. n(n + 1)(2n + 7)/6
<!-- id: vce-spec12-mi-10 -->

Explanation: Σ k(k + 2) = Σ k² + 2Σ k = n(n + 1)(2n + 1)/6 + n(n + 1) = n(n + 1)(2n + 7)/6. Check: n = 1 gives 3 and n = 2 gives 3 + 8 = 11. The option n(n + 1)(n + 2)/3 is the formula for Σ k(k + 1).

**A115.** B. (k³ − k) + 3k(k + 1)
<!-- id: vce-spec12-mi-11 -->

Explanation: (k + 1)³ − (k + 1) = k³ + 3k² + 3k + 1 − k − 1 = (k³ − k) + 3k² + 3k = (k³ − k) + 3k(k + 1). Both parts are then divisible by 3.

**A116.** C. The inductive step is valid but P(1) is false (1 + 1 + 1 = 3), so nothing has been proved
<!-- id: vce-spec12-mi-12 -->

Explanation: The algebra in the inductive step is correct, but P(1) is false since 3 is odd. Without a true base case the induction proves nothing; in fact n² + n + 1 is odd for every integer n.

**A117.** Let P(n) be 1 + 2 + … + n = n(n + 1)/2. Base case n = 1: LHS = 1 and RHS = 1 × 2/2 = 1, so P(1) is true [1]. Assume P(k) is true for some integer k ≥ 1: 1 + 2 + … + k = k(k + 1)/2 [1]. Then 1 + 2 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2 [1], which is P(k + 1). Since P(1) is true and P(k) ⇒ P(k + 1), P(n) is true for all integers n ≥ 1 by induction [1].
<!-- id: vce-spec12-mi-13 -->

Explanation: One mark each for the base case, the stated assumption P(k), the algebra reaching (k + 1)(k + 2)/2, and a concluding statement. Leaving out the conclusion is the easiest mark to lose.

**A118.** Base case n = 1: LHS = 1 and RHS = 2 − 1 = 1, so the formula holds [1]. Assume 1 + 2 + … + 2^(k − 1) = 2^k − 1 for some k ≥ 1 [1]. Adding the next term 2^k: (2^k − 1) + 2^k = 2 × 2^k − 1 = 2^(k + 1) − 1 [1]. This is the formula for n = k + 1, so by induction it is true for all integers n ≥ 1 [1].
<!-- id: vce-spec12-mi-14 -->

Explanation: One mark each: base case, inductive assumption, adding 2^k to reach 2^(k+1) − 1, and the conclusion. Adding 2^(k+1) as the next term is the most common slip.

**A119.** Base case n = 1: 7 − 1 = 6, which is divisible by 6 [1]. Assume 7^k − 1 = 6m for some integer m [1]. Then 7^(k + 1) − 1 = 7(7^k − 1) + 6 = 42m + 6 = 6(7m + 1) [1], which is divisible by 6. By induction, 7ⁿ − 1 is divisible by 6 for all n ≥ 1 [1].
<!-- id: vce-spec12-mi-15 -->

Explanation: One mark each: base case 6, assumption 7^k − 1 = 6m, rewriting 7^(k+1) − 1 as 7(7^k − 1) + 6 = 6(7m + 1), and the conclusion. Not introducing the integer m makes the divisibility step vague.

**A120.** Base case n = 4: 4! = 24 > 16 = 2⁴ [1]. Assume k! > 2^k for some k ≥ 4. Then (k + 1)! = (k + 1) × k! > (k + 1) × 2^k > 2 × 2^k = 2^(k + 1), since k + 1 ≥ 5 > 2 [1]. So the statement holds for n = k + 1, and by induction for all n ≥ 4 [1].
<!-- id: vce-spec12-mi-16 -->

Explanation: One mark for the base case at n = 4, one for the inductive step using k + 1 > 2, and one for the conclusion from n ≥ 4. Starting the base case at n = 1 fails, since 1 > 2 is false.

**A121.** Base case n = 1: 1 + 2 = 3, divisible by 3. Assume k³ + 2k = 3m for some integer m [1]. Then (k + 1)³ + 2(k + 1) = k³ + 3k² + 3k + 1 + 2k + 2 = (k³ + 2k) + 3(k² + k + 1) [1] = 3m + 3(k² + k + 1) = 3(m + k² + k + 1), which is divisible by 3. By induction the result holds for all n ≥ 1 [1].
<!-- id: vce-spec12-mi-17 -->

Explanation: One mark for the base case and assumption, one for expanding and regrouping as (k³ + 2k) + 3(k² + k + 1), and one for concluding divisibility. Expanding without regrouping leaves the divisibility unclear.

**A122.** The statement is false for n = 3, since 9 < 8 is false [1]. The inductive step cannot carry the true case n = 1 forward to n = 2, because it only works for k ≥ 3; starting instead from the first true case after that, n = 5 (25 < 32), it proves n² < 2ⁿ only for n ≥ 5 [1].
<!-- id: vce-spec12-mi-18 -->

Explanation: First mark: identify n = 3 as a value where the statement fails. Second mark: explain the step can't move from n = 1 to n = 2 or 3, so it only proves n ≥ 5 from a new base. Saying 'the base case is wrong' misidentifies the problem.

**A123.** LHS = 1² = 1 and RHS = 1 × 2 × 3/6 = 1, so LHS = RHS and the formula holds for n = 1 [1].
<!-- id: vce-spec12-mi-19 -->

Explanation: The mark needs both sides evaluated (each equals 1) and a statement that they agree. Writing only 'it works' without showing the calculation earns nothing.

**A124.** A. 2k² + 3k + 1, which equals 2(k + 1)² − (k + 1)
<!-- id: vce-spec12-mi-20 -->

Explanation: The next term is 4(k + 1) − 3 = 4k + 1, so the total becomes (2k² − k) + (4k + 1) = 2k² + 3k + 1, and expanding the target gives 2(k + 1)² − (k + 1) = 2k² + 3k + 1. The other options come from slips in adding 4k + 1 or in expanding 2(k + 1)².

**A125.** B. Because the inductive step only transfers truth from k to k + 1, so it needs one starting value that is actually true
<!-- id: vce-spec12-mi-21 -->

Explanation: The inductive step is a chain of implications P(k) ⇒ P(k + 1) with no first link; without a true starting statement P(n₀), nothing is anchored and the conclusion does not follow. The formula is in fact true at n = 1, so saying it is false there is wrong.

**A126.** A. Because 2k + 4 is even, so adding it to the even number k² + 3k gives an even number
<!-- id: vce-spec12-mi-22 -->

Explanation: The assumption P(k) says k² + 3k is even, and 2k + 4 = 2(k + 2) is also even; the sum of two even integers is even. The option claiming 2k + 4 is a multiple of 4 is false when k is odd, so it cannot justify the step.

**A127.** D. 9(3^(2k) − 1) + 8
<!-- id: vce-spec12-mi-23 -->

Explanation: 3^(2(k + 1)) − 1 = 9 × 3^(2k) − 1 = 9(3^(2k) − 1) + 9 − 1 = 9(3^(2k) − 1) + 8, which is a multiple of 8 because both 9(3^(2k) − 1) and 8 are. The tempting option 3(3^(2k) − 1) + 2 comes from multiplying by 3 instead of by 9, forgetting that the exponent increases by 2.

**A128.** Base case n = 1: 4¹ − 1 = 3, which is divisible by 3. [1] Assume that for some integer k ≥ 1, 4ᵏ − 1 = 3m for some integer m. [1] Then 4^(k + 1) − 1 = 4 × 4ᵏ − 1 = 4(4ᵏ − 1) + 3 = 4(3m) + 3 = 3(4m + 1), which is divisible by 3, so the statement holds for n = k + 1 and hence for all n ≥ 1 by induction. [1]
<!-- id: vce-spec12-mi-24 -->

Explanation: A mark for checking the base case, one for writing the inductive assumption as a multiple of 3, and one for rewriting the k + 1 expression as 3(4m + 1).

**A129.** Base case n = 1: the left side is 2 and the right side is 1 × 4/2 = 2, so the statement holds. [1] Assume the statement holds for n = k, that is, 2 + 5 + … + (3k − 1) = k(3k + 1)/2. [1] For n = k + 1 the next term is 3(k + 1) − 1 = 3k + 2, so the sum becomes k(3k + 1)/2 + (3k + 2) = (3k² + k + 6k + 4)/2 = (3k² + 7k + 4)/2. [1] Since 3k² + 7k + 4 = (k + 1)(3k + 4), this equals (k + 1)(3(k + 1) + 1)/2, which is the statement for n = k + 1. Hence by induction the formula holds for all n ≥ 1. [1]
<!-- id: vce-spec12-mi-25 -->

Explanation: One mark each for the base case, the inductive hypothesis, the algebra for the k + 1 case, and the factorisation and conclusion.

**A130.** Base case n = 1: LHS = 1 × 1! = 1 and RHS = 2! − 1 = 1, so the formula holds [1]. Assume 1 × 1! + … + k × k! = (k + 1)! − 1 [1]. Add (k + 1) × (k + 1)!: (k + 1)! − 1 + (k + 1)(k + 1)! = (k + 1)!(1 + k + 1) − 1 = (k + 2)(k + 1)! − 1 [1] = (k + 2)! − 1, which is the formula for n = k + 1. By induction it is true for all n ≥ 1 [1].
<!-- id: vce-spec12-mi-c1 -->

Explanation: One mark each: base case, assumption, adding (k + 1)·(k + 1)! and factorising to (k + 2)(k + 1)! − 1, and the conclusion. Forgetting that (k + 2)(k + 1)! = (k + 2)! stalls the final step.

#### Circle geometry and geometric proof

**A131.** B. 55°
<!-- id: vce-spec12-cg-1 -->

Explanation: The angle at the centre is twice the angle at the circumference standing on the same arc, so ∠ACB = 110°/2 = 55°. 125° is the angle at a point on the minor arc, (360° − 110°)/2.

**A132.** C. 56°
<!-- id: vce-spec12-cg-2 -->

Explanation: The angle in a semicircle is a right angle, so ∠ACB = 90° and ∠CBA = 180° − 90° − 34° = 56°. 146° comes from forgetting the right angle at C.

**A133.** D. 108°
<!-- id: vce-spec12-cg-3 -->

Explanation: Opposite angles of a cyclic quadrilateral are supplementary, so ∠BCD = 180° − 72° = 108°. 72° assumes opposite angles are equal, which holds for a parallelogram, not a cyclic quadrilateral.

**A134.** A. 12 cm
<!-- id: vce-spec12-cg-4 -->

Explanation: The tangent is perpendicular to the radius, so triangle OTP has a right angle at T and PT = √(13² − 5²) = √144 = 12 cm. √194 adds the squares instead of subtracting.

**A135.** B. 8
<!-- id: vce-spec12-cg-5 -->

Explanation: Intersecting chords: AP × PB = CP × PD, so 24 = 3 × PD and PD = 8. 4.5 comes from the proportion AP : PB = CP : PD, which is not the theorem.

**A136.** C. 6
<!-- id: vce-spec12-cg-6 -->

Explanation: Tangent–secant theorem: PT² = PA × PB = 4 × (4 + 5) = 36, so PT = 6. √20 uses AB instead of the whole secant PB.

**A137.** C. 16 cm
<!-- id: vce-spec12-cg-7 -->

Explanation: The perpendicular from the centre bisects the chord, so half the chord is √(10² − 6²) = 8 cm and the chord is 16 cm. 8 cm is only half the chord.

**A138.** C. 130°
<!-- id: vce-spec12-cg-8 -->

Explanation: ∠OAP = ∠OBP = 90°, and the angles of quadrilateral OAPB add to 360°, so ∠AOB = 360° − 90° − 90° − 50° = 130°.

**A139.** A. 40°
<!-- id: vce-spec12-cg-9 -->

Explanation: By the alternate segment theorem, the angle between a tangent and a chord equals the angle in the alternate segment, so ∠ACB = 40°. 80° is the angle the chord subtends at the centre.

**A140.** D. 38°
<!-- id: vce-spec12-cg-10 -->

Explanation: Angles in the same segment, standing on the same arc AB, are equal, so ∠ADB = 38°. 142° would be the angle for a point on the other side of AB.

**A141.** B. 130°
<!-- id: vce-spec12-cg-11 -->

Explanation: ∠ACB stands on the major arc AB, which subtends the reflex angle 360° − 100° = 260° at O, so ∠ACB = 260°/2 = 130°. 50° is the angle at a point on the major arc.

**A142.** A. 65°
<!-- id: vce-spec12-cg-12 -->

Explanation: ∠BCD = 180° − 65° = 115°, and ∠BAD = 180° − ∠BCD = 65°: the exterior angle of a cyclic quadrilateral equals the interior opposite angle. 115° is ∠BCD itself.

**A143.** C. A rectangle
<!-- id: vce-spec12-cg-13 -->

Explanation: A rectangle has opposite angles 90° + 90° = 180°, so it is cyclic. A rhombus, parallelogram or kite has supplementary opposite angles only in special cases (a square, a rectangle, or a kite with two right angles).

**A144.** D. If ∠APB = 90°, then P lies on the circle with diameter AB
<!-- id: vce-spec12-cg-14 -->

Explanation: The converse swaps the hypothesis and the conclusion: right angle ⇒ P on the circle with diameter AB. 'If ∠APB ≠ 90° then AB is not a diameter' is the contrapositive, which is equivalent to the original, not its converse.

**A145.** D. 4
<!-- id: vce-spec12-cg-15 -->

Explanation: x(x + 5) = 4 × 9 = 36, so x² + 5x − 36 = 0 and (x + 9)(x − 4) = 0. Lengths are positive, so x = 4. 9 comes from taking the root x = −9 and dropping the sign.

**A146.** B. 24
<!-- id: vce-spec12-cg-16 -->

Explanation: Tangents from a point are equal: AF = AD = 3, BD = BE = 5 and CE = CF = 4. Each side is a sum of two tangent lengths, so the perimeter is 2(3 + 5 + 4) = 24. 12 counts each tangent length once.

**A147.** D. 6√3
<!-- id: vce-spec12-cg-17 -->

Explanation: The isosceles triangle with apex 120° splits into two right triangles with angle 60° at the centre, so half the chord is 6 sin 60° = 3√3 and the chord is 6√3. 6 is the chord for a 60° angle.

**A148.** B. 24 cm
<!-- id: vce-spec12-cg-18 -->

Explanation: The radius of the small circle to the point of contact is perpendicular to the chord and bisects it, so half the chord is √(13² − 5²) = 12 cm and the chord is 24 cm.

**A149.** A. 8
<!-- id: vce-spec12-cg-19 -->

Explanation: The far intersection B gives PB = 4 + 12 = 16, so PT² = PA × PB = 64 and PT = 8. Equivalently OP = 10 and PT = √(10² − 6²). 10 is the distance to the centre, not the tangent length.

**A150.** A. 65°
<!-- id: vce-spec12-cg-20 -->

Explanation: Triangle OAB is isosceles (OA = OB), so ∠OBA = 25° and ∠AOB = 130°. The angle at the circumference is half the angle at the centre: ∠ACB = 65°.

**A151.** A. 35
<!-- id: vce-spec12-cg-21 -->

Explanation: Opposite angles are supplementary: (2x + 10) + (3x − 5) = 180, so 5x = 175 and x = 35. 15 comes from setting the two angles equal, which is the rule for a parallelogram.

**A152.** B. the triangles formed by radii are isosceles, so their base angles are equal
<!-- id: vce-spec12-cg-22 -->

Explanation: Join the point on the circumference to O and extend. The two triangles have two radii as sides, so their base angles are equal, and the exterior angle of each is twice a base angle. The other three facts are proved later, some using this theorem.

**A153.** C. AB and CD are the same distance from the centre
<!-- id: vce-spec12-cg-23 -->

Explanation: Equal chords subtend equal angles at the centre and are equidistant from it. They need not be parallel or pass through the centre, and a point on a minor arc sees a chord at a supplementary angle to a point on the major arc.

**A154.** D. 140°
<!-- id: vce-spec12-cg-24 -->

Explanation: By the alternate segment theorem, a point on the major arc sees AB at 70°, and the angle at the centre is twice that: ∠AOB = 140°. Also, ∠OAB = 90° − 70° = 20°, giving 180° − 2 × 20° = 140°.

**A155.** B. 12.5
<!-- id: vce-spec12-cg-25 -->

Explanation: Triangles ADE and ABC are similar (corresponding angles), so BC/DE = AB/AD = 10/4 and BC = 12.5. 7.5 uses the ratio DB/AD instead of AB/AD.

**A156.** C. parallelogram
<!-- id: vce-spec12-cg-26 -->

Explanation: By the midpoint theorem, each pair of opposite sides of the new figure is parallel to a diagonal of the original and half its length, so it is a parallelogram. It is a rectangle only when the diagonals are perpendicular.

**A157.** A. a rhombus that is not a square
<!-- id: vce-spec12-cg-27 -->

Explanation: A rhombus has perpendicular diagonals, but its opposite angles are equal and add to 180° only when both are 90°. A rectangle that is not a square does not have perpendicular diagonals, so it does not satisfy the hypothesis.

**A158.** D. 105°
<!-- id: vce-spec12-cg-28 -->

Explanation: ∠BAD = 30° + 45° = 75°, and ∠BCD is opposite it, so ∠BCD = 180° − 75° = 105°. 75° is ∠BAD.

**A159.** C. 56°
<!-- id: vce-spec12-cg-29 -->

Explanation: PA = PB, so triangle PAB is isosceles with ∠PBA = 62° and ∠APB = 180° − 124° = 56°.

**A160.** A. 2
<!-- id: vce-spec12-cg-30 -->

Explanation: PA × PB = PC × PD gives 3 × 8 = 4 × PD, so PD = 6 and CD = PD − PC = 2. 6 is PD, the whole secant.

**A161.** Let AB be a diameter with centre O and P a point on the circle. OA = OP = OB (radii), so triangles OAP and OBP are isosceles: ∠OAP = ∠OPA = x and ∠OBP = ∠OPB = y. [1] The angle sum of triangle APB gives x + y + (x + y) = 180°. [1] So x + y = 90°, that is ∠APB = 90°. [1]
<!-- id: vce-spec12-cg-31 -->

Explanation: Common mistake: assuming ∠APB = 90° to find x and y, which uses the result being proved.

**A162.** ∠AOC = 2 × 58° = 116° (angle at the centre). [1] Triangle OAC is isosceles, so ∠OAC = (180° − 116°)/2 = 32°. [1]
<!-- id: vce-spec12-cg-32 -->

Explanation: Common mistake: taking ∠OAC = 58°, as if O were on the circle.

**A163.** ∠ABC + ∠ADC = 180°, so 4∠ADC = 180°. [1] ∠ADC = 45° and ∠ABC = 135°. [1]
<!-- id: vce-spec12-cg-33 -->

Explanation: Common mistake: pairing ∠ABC with ∠BCD, which are adjacent, not opposite.

**A164.** OP² = 7² + 1² = 50 and the radius is 5. [1] The tangent is perpendicular to the radius, so PT = √(50 − 25) = 5. [1]
<!-- id: vce-spec12-cg-34 -->

Explanation: Common mistake: using OP = √50 as the tangent length.

**A165.** CP × PD = AP × PB = 40. [1] With CP = t and PD = 14 − t: t(14 − t) = 40, so t² − 14t + 40 = 0. [1] (t − 4)(t − 10) = 0, so CP = 4 and PD = 10. [1]
<!-- id: vce-spec12-cg-35 -->

Explanation: Common mistake: writing CP × PD = AP + PB = 13.

**A166.** The perpendicular from the centre bisects the chord, so the distance is √(13² − 12²) = 5 cm. [1]
<!-- id: vce-spec12-cg-36 -->

Explanation: Common mistake: using the whole chord, √(13² − 24²), which is not real.

**A167.** Let the tangents touch the circle, centre O, at A and B. ∠OAP = ∠OBP = 90° since a tangent is perpendicular to the radius. [1] OA = OB (radii) and OP is common, so triangles OAP and OBP are congruent (RHS). [1] Hence PA = PB. [1]
<!-- id: vce-spec12-cg-37 -->

Explanation: Common mistake: claiming congruence by SSA without the right angles, which is not a valid test in general.

**A168.** Let ABCD be cyclic with centre O. ∠BAD stands on arc BCD, so the angle at the centre on that arc is 2∠BAD. [1] ∠BCD stands on arc BAD, so the angle at the centre on that arc is 2∠BCD. [1] The two angles at the centre make a full revolution: 2∠BAD + 2∠BCD = 360°, so ∠BAD + ∠BCD = 180°. [1]
<!-- id: vce-spec12-cg-38 -->

Explanation: Common mistake: using both angles on the same arc, which gives equal angles instead of a full revolution.

**A169.** By the alternate segment theorem, ∠ACB = 48°. [1] ∠BAC = 180° − 75° − 48° = 57°. [1]
<!-- id: vce-spec12-cg-39 -->

Explanation: Common mistake: matching the 48° angle to ∠ABC, which is the angle in the wrong segment.

**A170.** PT² = PA × PB, so PB = 144/8 = 18. [1] AB = PB − PA = 10. [1]
<!-- id: vce-spec12-cg-40 -->

Explanation: Common mistake: giving PB = 18 as the answer instead of AB.

**A171.** The distance between the centres is 9 + 4 = 13 cm. [1] The tangent length is √(13² − (9 − 4)²) = √144 = 12 cm. [1]
<!-- id: vce-spec12-cg-41 -->

Explanation: Common mistake: using 9 + 4 instead of 9 − 4 inside the square root, which is the formula for a tangent passing between the circles.

**A172.** Let O be the centre, AB the chord and M the foot of the perpendicular from O. ∠OMA = ∠OMB = 90°, OA = OB (radii) and OM is common. [1] So triangles OMA and OMB are congruent (RHS) and AM = MB. [1]
<!-- id: vce-spec12-cg-42 -->

Explanation: Common mistake: assuming M is the midpoint, which is what has to be proved.

**A173.** Converse: if ABCD is a quadrilateral with ∠A + ∠C = 180°, then ABCD is cyclic. [1] It is true: a quadrilateral with a pair of supplementary opposite angles is cyclic. [1]
<!-- id: vce-spec12-cg-43 -->

Explanation: Common mistake: writing the contrapositive (if ∠A + ∠C ≠ 180° then ABCD is not cyclic) as the converse.

**A174.** Join AC and BD. ∠CAB = ∠CDB (angles in the same segment, on arc CB) and ∠APC = ∠DPB (vertically opposite). [1] So triangles APC and DPB are similar (AA). [1] Hence AP/DP = CP/BP, which gives AP × PB = CP × PD. [1]
<!-- id: vce-spec12-cg-44 -->

Explanation: Common mistake: pairing the vertices in the wrong order, which leads to AP/CP = PB/PD.

**A175.** Each side subtends 120° at the centre, so by the cosine rule 81 = r² + r² − 2r² cos 120° = 3r². [1] r² = 27, so r = 3√3 cm. [1]
<!-- id: vce-spec12-cg-45 -->

Explanation: Common mistake: using the inradius (half the circumradius), which gives 3√3/2.

**A176.** ∠A + ∠C = 180°, so 4x = 180 and x = 45. [1] ∠B = 90°, so ∠D = 180° − 90° = 90°. [1]
<!-- id: vce-spec12-cg-46 -->

Explanation: Common mistake: adding ∠A and ∠B, which are adjacent angles.

**A177.** Each side subtends 360°/5 = 72° at the centre, so ∠ACB, standing on arc AB, is 36°. [1]
<!-- id: vce-spec12-cg-47 -->

Explanation: Common mistake: giving the interior angle of the pentagon, 108°.

**A178.** Let AF = AE = x, BF = BD = y and CD = CE = z, since tangents from a point are equal. Then x + y = 7, y + z = 8 and z + x = 9. [1] Adding, x + y + z = 12, so x = 12 − 8 = 4. [1]
<!-- id: vce-spec12-cg-48 -->

Explanation: Common mistake: assuming the incircle touches AB at its midpoint, giving 3.5.

**A179.** Let T be on the tangent, so the angle to prove about is ∠TAB. ∠TAD = 90° (tangent ⊥ radius) and ∠ABD = 90° (angle in a semicircle). [1] So ∠TAB = 90° − ∠BAD and, in triangle ABD, ∠ADB = 90° − ∠BAD, hence ∠TAB = ∠ADB. [1] ∠ADB = ∠ACB (angles in the same segment on arc AB), so ∠TAB = ∠ACB. [1]
<!-- id: vce-spec12-cg-49 -->

Explanation: Common mistake: assuming C is the end of the diameter, which proves only a special case.

**A180.** Opposite angles of a parallelogram are equal, and opposite angles of a cyclic quadrilateral add to 180°. [1] So each of them is 90°, and a parallelogram with a right angle is a rectangle. [1]
<!-- id: vce-spec12-cg-50 -->

Explanation: Common mistake: showing only that one angle is 90° without explaining why that makes all four 90°.

**A181.** AD is a transversal of the parallel lines, so ∠BAD = ∠ADC (alternate angles). [1] ∠BAD stands on chord BD and ∠ADC stands on chord AC, at points of the same circle. [1] Equal angles at the circumference stand on equal chords, so BD = AC. [1]
<!-- id: vce-spec12-cg-51 -->

Explanation: Common mistake: assuming the trapezium is isosceles at the start, which is the result to be proved.

**A182.** ∠BAC = 90°, so BC is a diameter (converse of the angle in a semicircle). [1] The centre is the midpoint of BC, (4, 3), and the radius is BC/2 = 10/2 = 5. [1]
<!-- id: vce-spec12-cg-52 -->

Explanation: Common mistake: taking the centre as the average of all three points, (8/3, 2), which is the centroid.

**A183.** PA = √(10² − 6²) = 8. [1] AB is perpendicular to OP and meets it at M, so AM is the height of right triangle OAP onto its hypotenuse: AM = (OA × PA)/OP = 48/10 = 4.8. [1] AB = 2 × 4.8 = 9.6. [1]
<!-- id: vce-spec12-cg-53 -->

Explanation: Common mistake: assuming AB = PA, which holds only when ∠APB = 60°.

**A184.** The triangle formed by the chord and two radii is equilateral, so the chord subtends 60° at the centre. [1] At the major arc it subtends 30°, and at the minor arc 180° − 30° = 150°. [1]
<!-- id: vce-spec12-cg-54 -->

Explanation: Common mistake: giving 60° as the angle at the circumference, which is the angle at the centre.

**A185.** Proving the angle at the centre theorem
<!-- id: vce-spec12-cg-m1 -->
*Multi-part question · 5 marks*

**a.** \(OA = OP\), so triangle \(OAP\) is isosceles and its base angles are equal. *(1 mark)*

1. \(OA\) and \(OP\) are radii, so triangle \(OAP\) is isosceles and \(\angle OAP = \angle OPA = x\). *(1 mark)*

Common mistake: Saying the angles are equal because they look equal, without naming the equal radii.

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**b.** \(\angle AOQ\) is an exterior angle of triangle \(OAP\). *(1 mark)*

1. \(\angle AOQ\) is the exterior angle of triangle \(OAP\) at \(O\), so it equals the sum of the two interior opposite angles: \(x + x = 2x\). *(1 mark)*

Common mistake: Writing \(\angle AOQ = 180^\circ - 2x\), which is \(\angle AOP\), the interior angle.

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**c.** \(\angle AOB = 2x + 2y = 2(x + y) = 2\angle APB\) *(2 marks)*

1. In the same way, triangle \(OBP\) is isosceles and \(\angle BOQ = 2y\). *(1 mark)*
2. \(\angle AOB = \angle AOQ + \angle BOQ = 2x + 2y = 2(x + y) = 2\angle APB\). *(1 mark)*

Common mistake: Proving only \(\angle AOQ = 2x\) and stopping, which covers one triangle and not the whole angle.

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**d.** \(\angle APB = 90^\circ\): the angle in a semicircle is a right angle. *(1 mark)*

1. If \(AB\) is a diameter then \(\angle AOB = 180^\circ\), so \(\angle APB = 90^\circ\): the angle in a semicircle is a right angle. *(1 mark)*

Common mistake: Using \(\angle AOB = 360^\circ\) for a diameter, which gives \(180^\circ\).

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**A186.** Tangents to a circle from an external point
<!-- id: vce-spec12-cg-m2 -->
*Multi-part question · 6 marks*

**a.** \(5\sqrt{3}\) *(1 mark)*

1. \(\angle OAP = 90^\circ\), so \(PA = \sqrt{10^2 - 5^2} = \sqrt{75} = 5\sqrt{3}\). *(1 mark)*

Common mistake: Using \(\sqrt{10^2 + 5^2}\), as if \(OP\) were a leg of the right triangle.

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**b.** \(\angle AOP = 60^\circ\), \(\angle APB = 60^\circ\) *(2 marks)*

1. \(\cos\angle AOP = \dfrac{OA}{OP} = \dfrac{5}{10} = \dfrac{1}{2}\), so \(\angle AOP = 60^\circ\). *(1 mark)*
2. \(\angle APO = 90^\circ - 60^\circ = 30^\circ\), and by symmetry \(\angle APB = 2 \times 30^\circ = 60^\circ\). *(1 mark)*

Common mistake: Giving \(\angle APO = 30^\circ\) as \(\angle APB\), forgetting the second tangent.

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**c.** \(A\left(\dfrac{5}{2}, \dfrac{5\sqrt{3}}{2}\right)\) *(2 marks)*

1. \(A\) is at angle \(60^\circ\) from the positive \(x\)-axis on a circle of radius 5. *(1 mark)*
2. \(A = (5\cos 60^\circ, 5\sin 60^\circ) = \left(\dfrac{5}{2}, \dfrac{5\sqrt{3}}{2}\right)\). *(1 mark)*

Common mistake: Swapping the coordinates, \(\left(\dfrac{5\sqrt{3}}{2}, \dfrac{5}{2}\right)\), which is at \(30^\circ\).

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**d.** \(25\sqrt{3}\) *(1 mark)*

1. \(OAPB\) is two congruent right triangles: \(2 \times \dfrac{1}{2} \times 5 \times 5\sqrt{3} = 25\sqrt{3}\). *(1 mark)*

Common mistake: Counting one triangle only, \(\dfrac{25\sqrt{3}}{2}\).

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**A187.** Intersecting chords and the power of a point
<!-- id: vce-spec12-cg-m3 -->
*Multi-part question · 5 marks*

**a.** \(6\) *(1 mark)*

1. \(AP \times PB = CP \times PD\), so \(24 = 4 \times PD\) and \(PD = 6\). *(1 mark)*

Common mistake: Using \(AP : PB = CP : PD\), which gives \(PD = \dfrac{8}{3}\).

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**b.** \(r = 2\sqrt{7}\) *(2 marks)*

1. \(PE \times PF = AP \times PB\), so \((r - 2)(r + 2) = 24\). *(1 mark)*
2. \(r^2 - 4 = 24\), so \(r^2 = 28\) and \(r = 2\sqrt{7}\). *(1 mark)*

Common mistake: Writing \(r^2 + 4 = 24\), which gives \(r = 2\sqrt{5}\).

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**c.** \(4\sqrt{6}\) *(2 marks)*

1. A chord at distance \(d \le 2\) from \(O\) has length \(2\sqrt{r^2 - d^2}\), which is smallest when \(d\) is largest, so the shortest chord through \(P\) is perpendicular to \(OP\). *(1 mark)*
2. Its length is \(2\sqrt{28 - 4} = 2\sqrt{24} = 4\sqrt{6}\). *(1 mark)*

Common mistake: Choosing the chord through \(O\), which is the longest chord through \(P\), not the shortest.

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**A188.** Altitudes and a cyclic quadrilateral
<!-- id: vce-spec12-cg-m4 -->
*Multi-part question · 5 marks*

**a.** They lie on the circle with diameter \(BC\). *(2 marks)*

1. \(\angle BEC = 90^\circ\) and \(\angle BFC = 90^\circ\), since \(BE\) and \(CF\) are altitudes. *(1 mark)*
2. By the converse of the angle in a semicircle, \(E\) and \(F\) both lie on the circle with diameter \(BC\). *(1 mark)*

Common mistake: Claiming \(BCEF\) is cyclic because its opposite angles at \(E\) and \(F\) add to \(180^\circ\); those angles are not opposite in \(BCEF\).

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**b.** \(\angle AEF\) is the exterior angle of cyclic quadrilateral \(BCEF\) at \(E\). *(2 marks)*

1. \(BCEF\) is cyclic, so \(\angle FEC + \angle FBC = 180^\circ\). *(1 mark)*
2. \(\angle AEF = 180^\circ - \angle FEC = \angle FBC = \angle ABC\). *(1 mark)*

Common mistake: Using \(\angle AEF = \angle ACB\), which pairs the wrong angles.

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**c.** \(\angle AEF = 70^\circ\), \(\angle AFE = 50^\circ\) *(1 mark)*

1. \(\angle AEF = \angle ABC = 70^\circ\), and in the same way \(\angle AFE = \angle ACB = 50^\circ\) (check: \(\angle A = 60^\circ\) and \(60 + 70 + 50 = 180\)). *(1 mark)*

Common mistake: Swapping the two angles, giving \(\angle AEF = 50^\circ\).

Topic: Circle geometry and geometric proof (vce-spec12-circle-geometry-and-proof)

**A189.** Join TA and TB. By the alternate segment theorem, ∠PTA = ∠TBA, that is ∠PTA = ∠PBT. [1] ∠TPA = ∠BPT, the same angle at P. [1] So triangles PTA and PBT are similar (AA). [1] Hence PT/PB = PA/PT, so PT² = PA × PB. [1]
<!-- id: vce-spec12-cg-c1 -->

Explanation: Common mistake: matching triangle PTA with triangle PTB in the wrong vertex order, which gives PT/PA = PB/PT and loses the proof.

**A190.** Let the incircle with centre I touch BC, CA and AB. The radii to the two legs are perpendicular to them and the angle at C is 90°, so those radii and the legs form a square of side r, giving tangent lengths r from C. [1] The tangent lengths from B and A are then a − r and b − r. [1] The hypotenuse is made of the tangents from A and B: c = (a − r) + (b − r), so r = (a + b − c)/2. [1] For 5, 12, 13: r = (5 + 12 − 13)/2 = 2. [1]
<!-- id: vce-spec12-cg-c2 -->

Explanation: Common mistake: using r = (a + b + c)/2, which is the semi-perimeter, or forgetting that the tangent lengths from C equal r.

#### Karnaugh maps and binary numbers

**A191.** A. 11
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-1 -->

Explanation: 8 + 0 + 2 + 1 = 11.

**A192.** D. 101101₂
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-2 -->

Explanation: 45 = 32 + 8 + 4 + 1, so the digits are 1, 0, 1, 1, 0, 1.

**A193.** C. 1001₂
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-3 -->

Explanation: In base 10, this is 6 + 3 = 9 = 1001₂.

**A194.** D. Only one variable changes between neighbours
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-4 -->

Explanation: Neighbouring squares then differ in one variable, which cancels when they are grouped. The first and last columns are neighbours too.

**A195.** B. 6
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-5 -->

Explanation: Groups have 1, 2, 4, 8, … squares, as each doubling removes one variable.

**A196.** B. z
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-6 -->

Explanation: All four squares form one group. The variables x and y both change in the group, so they cancel.

**A197.** D. ¬z
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-7 -->

Explanation: In all four, z = 0. x and y take every pair of values, so they cancel.

**A198.** A. x·y
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-8 -->

Explanation: There is a carry only for 1 + 1 = 10₂, so both digits must be 1.

**A199.** Group 000 with 001: z changes, so this gives ¬x·¬y. Group 101 with 111: y changes, so this gives x·z. The expression is ¬x·¬y + x·z.
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-9 -->

Explanation: The pair 001 and 101 also forms a group (¬y·z), but it isn’t needed, as both squares are already covered.

**A200.** The triples are 011, 101, 110 and 111. Group 011 with 111 to give y·z. Group 101 with 111 to give x·z. Group 110 with 111 to give x·y. The expression is x·y + y·z + x·z.
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-10 -->

Explanation: The square 111 can be used in more than one group.

**A201.** 10110₂ = 16 + 4 + 2 = 22 and 1101₂ = 8 + 4 + 1 = 13. The sum is 35. As 35 = 32 + 2 + 1, the sum is 100011₂.
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-11 -->

Explanation: You can check by adding the binary numbers directly, with carries.

**A202.** Every place value in binary except the last is a multiple of 2. So the number is a multiple of 2 plus its last digit, and it is even exactly when that digit is 0.
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-12 -->

Explanation: The same idea shows that a number is divisible by 4 exactly when its last two binary digits are 0.

**A203.** The squares 010, 011, 110 and 111 all have y = 1, so they form a group that gives y. The square 101 can be grouped with 111, which gives x·z. So f = y + x·z. By De Morgan’s laws, ¬f = ¬y·¬(x·z) = ¬y·(¬x + ¬z).
<!-- id: vce-spec12-karnaugh-maps-and-binary-numbers-c1 -->

Explanation: Use the largest group possible for each 1, even if it overlaps with another group.

### Number, algorithms and sequences

#### Number systems and divisibility

**A204.** B. √20
<!-- id: vce-spec12-nd-1 -->

Explanation: √20 = 2√5 and 5 is not a perfect square, so it cannot be written as a fraction. √49 = 7 and recurring decimals are rational.

**A205.** D. 5/11
<!-- id: vce-spec12-nd-2 -->

Explanation: Let x = 0.4545…; then 100x = 45.4545…, so 99x = 45 and x = 45/99 = 5/11. 9/20 is the terminating decimal 0.45.

**A206.** A. 9√2
<!-- id: vce-spec12-nd-3 -->

Explanation: √72 = 6√2 and √18 = 3√2, so the sum is 9√2. Adding the numbers under the roots (giving √90) is not allowed.

**A207.** C. 3 + √5
<!-- id: vce-spec12-nd-4 -->

Explanation: Multiply top and bottom by 3 + √5: 4(3 + √5)/(9 − 5) = 3 + √5. 12 + 4√5 is the numerator before dividing by the denominator 4.

**A208.** C. 2³ × 3² × 5
<!-- id: vce-spec12-nd-5 -->

Explanation: 360 = 8 × 45 = 2³ × 3² × 5. The other options multiply to 540, 600 and 720.

**A209.** A. HCF = 42, LCM = 252
<!-- id: vce-spec12-nd-6 -->

Explanation: 84 = 2² × 3 × 7 and 126 = 2 × 3² × 7. HCF = 2 × 3 × 7 = 42 and LCM = 2² × 3² × 7 = 252. 10 584 is just 84 × 126, which ignores the common factor.

**A210.** D. 18
<!-- id: vce-spec12-nd-7 -->

Explanation: 252 = 1 × 198 + 54; 198 = 3 × 54 + 36; 54 = 1 × 36 + 18; 36 = 2 × 18 + 0. The last non-zero remainder is 18.

**A211.** B. x = 2
<!-- id: vce-spec12-nd-8 -->

Explanation: A number is divisible by 9 when its digit sum is. 3 + 7 + x + 4 + 2 = 16 + x must be a multiple of 9, so x = 2 (sum 18).

**A212.** D. 1
<!-- id: vce-spec12-nd-9 -->

Explanation: 3² = 9 ≡ 1 (mod 8), so 3⁵⁰ = (3²)²⁵ ≡ 1. The remainder 3 would only occur for an odd exponent.

**A213.** B. 6
<!-- id: vce-spec12-nd-10 -->

Explanation: ab ≡ 4 × 5 = 20 ≡ 6 (mod 7). The value 2 comes from adding instead of multiplying (4 + 5 = 9 ≡ 2).

**A214.** A. −7 ∈ Z
<!-- id: vce-spec12-nd-11 -->

Explanation: −7 is an integer. Negative numbers are not natural numbers, 3/4 is not an integer, and √5 is irrational.

**A215.** C. 24
<!-- id: vce-spec12-nd-12 -->

Explanation: 360 = 2³ × 3² × 5, so the number of divisors is (3 + 1)(2 + 1)(1 + 1) = 24. Adding the exponents (giving 6) is a common slip.

**A216.** Let x = 0.3111…. Then 10x = 3.111… and 100x = 31.111… [1]. Subtracting, 90x = 31.111… − 3.111… = 28 [1]. So x = 28/90 = 14/45 [1].
<!-- id: vce-spec12-nd-13 -->

Explanation: One mark for setting up 10x and 100x, one for subtracting to 90x = 28, and one for simplifying to 14/45. Using 10x and x gives a non-terminating difference because of the non-repeating 3.

**A217.** Multiply by (2 + √3)/(2 + √3): (2 + √3)²/(4 − 3) [1] = 4 + 4√3 + 3 = 7 + 4√3 [1].
<!-- id: vce-spec12-nd-14 -->

Explanation: First mark: multiply top and bottom by the conjugate 2 + √3. Second mark: simplify to 7 + 4√3. Expanding (2 + √3)² as 4 + 3 omits the middle term.

**A218.** Let the odd integer be 2k + 1. Then (2k + 1)² = 4k² + 4k + 1 = 4k(k + 1) + 1 [1]. k(k + 1) is a product of consecutive integers so is even, k(k + 1) = 2m [1]. Hence (2k + 1)² = 8m + 1, remainder 1 [1].
<!-- id: vce-spec12-nd-15 -->

Explanation: One mark for (2k + 1)² = 4k(k + 1) + 1, one for k(k + 1) being even, and one for the 8m + 1 form. Stopping at 4k² + 4k + 1 only shows a remainder of 1 mod 4.

**A219.** 1071 = 2 × 462 + 147 [1]. 462 = 3 × 147 + 21 [1]. 147 = 7 × 21 + 0, so the HCF is 21 [1].
<!-- id: vce-spec12-nd-16 -->

Explanation: One mark per division step, ending at remainder 0 with HCF 21. Arithmetic errors in a remainder carry through, so check each step by multiplying back.

**A220.** 5² = 25 ≡ −1 (mod 13), so 5⁴ ≡ 1 [1]. 77 = 4 × 19 + 1, so 5⁷⁷ = (5⁴)¹⁹ × 5 [1] ≡ 5 (mod 13), so the remainder is 5 [1].
<!-- id: vce-spec12-nd-17 -->

Explanation: One mark for finding 5⁴ ≡ 1 (mod 13), one for writing 77 = 4 × 19 + 1, and one for remainder 5. Trying to compute 5⁷⁷ directly isn't feasible and earns nothing.

**A221.** Using (a + b)² − (a − b)² = 4ab [1], the expression is 4√6 × √2 = 4√12 = 8√3 [1].
<!-- id: vce-spec12-nd-18 -->

Explanation: First mark: use (a + b)² − (a − b)² = 4ab, or expand both squares. Second mark: simplify 4√12 to 8√3. Forgetting to simplify √12 leaves the answer unproven.

**A222.** 3 × 5 = 15 ≡ 1 (mod 7), so 5 is the inverse of 3 [1]. Multiply both sides by 5: x ≡ 20 ≡ 6 (mod 7), so x = 6 [1].
<!-- id: vce-spec12-nd-19 -->

Explanation: One mark for finding 5 as the inverse of 3 mod 7. One for x ≡ 20 ≡ 6, so x = 6. Dividing 4 by 3 as a fraction isn't valid in modular arithmetic.

**A223.** C. 118/495
<!-- id: vce-spec12-nd-20 -->

Explanation: Let x = 0.23838…; then 100x = 23.838…, so 99x = 23.6 = 236/10 and x = 236/990 = 118/495. The tempting choice 238/999 would be correct if the whole block 238 repeated, but here the 2 does not recur.

**A224.** B. 21
<!-- id: vce-spec12-nd-21 -->

Explanation: Since 84 = 2² × 3 × 7, we need to supply one more factor of 3 and one more factor of 7, so k = 21 and 84 × 21 = 1764 = 42². The tempting answer 84 would give 84², a square, but it is not the smallest such k.

**A225.** A. 30
<!-- id: vce-spec12-nd-22 -->

Explanation: An even divisor must use a power of 2 from 2¹, 2², 2³ (3 choices), a power of 3 from 3⁰ to 3⁴ (5 choices) and a power of 5 from 5⁰ or 5¹ (2 choices), giving 3 × 5 × 2 = 30. The tempting answer 40 counts all divisors, including the odd ones such as 1, 3 and 9.

**A226.** D. 4
<!-- id: vce-spec12-nd-23 -->

Explanation: Since 4 ≡ −1 (mod 5), 4⁴³ ≡ (−1)⁴³ ≡ −1 ≡ 4 (mod 5), so the remainder is 4. The tempting answer 1 is the remainder of 4⁴², since even powers of 4 are 1 modulo 5; the odd exponent leaves one factor of 4.

**A227.** Multiply the numerator and denominator by √7 + √5: 6(√7 + √5)/((√7 − √5)(√7 + √5)). [1] The denominator becomes 7 − 5 = 2, so the expression simplifies to 6(√7 + √5)/2 = 3(√7 + √5). [1]
<!-- id: vce-spec12-nd-24 -->

Explanation: One mark for multiplying by the conjugate and using the difference of two squares in the denominator, and one for simplifying to 3(√7 + √5).

**A228.** 1599 = 2 × 650 + 299 and 650 = 2 × 299 + 52. [1] Then 299 = 5 × 52 + 39 and 52 = 1 × 39 + 13. [1] Finally 39 = 3 × 13 + 0, so the last non-zero remainder, and hence the HCF, is 13. [1]
<!-- id: vce-spec12-nd-25 -->

Explanation: Marks for the first divisions with correct remainders, for continuing until the remainder reaches 13, and for identifying the last non-zero remainder as the HCF.

**A229.** D. 16
<!-- id: vce-spec12-nd-26 -->

Explanation: Each of the four elements is either in or out of a subset, so there are 2⁴ = 16 subsets.

**A230.** The power set is {∅, {1}, {{2}}, {1, {2}}}. {2} is an element of A. It isn’t a subset of A, as 2 is not an element of A.
<!-- id: vce-spec12-nd-27 -->

Explanation: The set {{2}}, which contains {2}, is a subset of A.

**A231.** Factorise: n⁵ − n = n(n⁴ − 1) = n(n − 1)(n + 1)(n² + 1) [1]. Every integer is congruent to 0, 1, 2, 3 or 4 (mod 5). If n ≡ 0, 1 or 4, then n, n − 1 or n + 1 is divisible by 5 [1]. If n ≡ 2 or 3, then n² ≡ 4 (mod 5), so n² + 1 ≡ 0 (mod 5) [1]. In every case one factor is divisible by 5, so n⁵ − n is divisible by 5 [1].
<!-- id: vce-spec12-nd-c1 -->

Explanation: One mark for factorising, then marks for each residue case: 0, 1 or 4 giving a factor of 5, and 2 or 3 making n² + 1 divisible by 5. Checking only a few values of n isn't a proof.

#### Algorithms and pseudocode

**A232.** A. 42
<!-- id: vce-spec12-ap-1 -->

Explanation: x takes the values 3, 8, 19, 42 for i = 1, 2, 3, 4. 19 is the value after only three passes.

**A233.** C. 55
<!-- id: vce-spec12-ap-2 -->

Explanation: s = 1 + 4 + 9 + 16 + 25 = 55. 225 is (1 + 2 + 3 + 4 + 5)² and 15 is the sum of the i values.

**A234.** B. 5
<!-- id: vce-spec12-ap-3 -->

Explanation: n takes the values 50, 25, 12.5, 6.25, 3.125; the loop stops once n ≤ 5, after 5 passes.

**A235.** D. 6
<!-- id: vce-spec12-ap-4 -->

Explanation: (a, b) goes (48, 18) → (18, 12) → (12, 6) → (6, 0). The loop ends with a = 6, the HCF of 48 and 18. b ends at 0 but a is printed.

**A236.** D. 12
<!-- id: vce-spec12-ap-5 -->

Explanation: f(4) = 9, f(9) = 19, f(19) = 12. 19 is the value after only two applications.

**A237.** B. 8
<!-- id: vce-spec12-ap-6 -->

Explanation: √97 ≈ 9.8 so ⌊√97⌋ = 9, and d runs over 2, 3, …, 9, which is 8 values. Counting 9 values forgets that the loop starts at 2.

**A238.** A. [2, 2.25]
<!-- id: vce-spec12-ap-7 -->

Explanation: f(2.5) = 1.25 > 0 and f(2) < 0, so the root is in [2, 2.5]. f(2.25) = 0.0625 > 0, so the root is in [2, 2.25].

**A239.** C. Change i < n to i ≤ n
<!-- id: vce-spec12-ap-8 -->

Explanation: The loop stops before adding n, so the condition must be i ≤ n. Setting s ← 1 would add an extra 1 and still miss n.

**A240.** A. 6
<!-- id: vce-spec12-ap-9 -->

Explanation: x > y is false, so z ← 5 − 3 = 2; then z ← 2 × 3 = 6. −6 would come from using the first branch (3 − 5 = −2).

**A241.** C. 8
<!-- id: vce-spec12-ap-10 -->

Explanation: i takes the values 3, 5, 7, 9, 11, 13, 15, 17, which is 8 values: (17 − 3)/2 + 1. Using 14/2 = 7 forgets to count both ends.

**A242.** B. 13
<!-- id: vce-spec12-ap-11 -->

Explanation: b takes the values 2, 3, 5, 8, 13 after each pass, so 13 is printed. 8 is the value after four passes.

**A243.** D. 15
<!-- id: vce-spec12-ap-12 -->

Explanation: 14² = 196 < 200 so n becomes 15; 15² = 225 is not < 200, so the loop stops and 15 is printed. 14 is the last n that passed the test.

**A244.** i = 1: y = 1 × 2 + 1 = 3 [1]. i = 2: y = 3 × 2 + 2 = 8; i = 3: y = 8 × 2 + 3 = 19. Output is 19 [1].
<!-- id: vce-spec12-ap-13 -->

Explanation: First mark: correct y after i = 1. Second mark: the remaining passes and the output 19. Updating y with x + i instead of y × x + i is the common tracing error.

**A245.** s ← 0 [1] | for i from 1 to n | s ← s + (2i − 1) [1] | end for | print s [1].
<!-- id: vce-spec12-ap-14 -->

Explanation: One mark for initialising s, one for the correct loop and term 2i − 1, and one for printing s after the loop. Printing inside the loop outputs partial sums.

**A246.** Pass 1: a = 35, b = 21 [1]. Pass 2: a = 21, b = 14; pass 3: a = 14, b = 7 [1]. Pass 4: a = 7, b = 0, so the output is 7 (the HCF of 91 and 35) [1].
<!-- id: vce-spec12-ap-15 -->

Explanation: One mark for each stage of the trace, ending at a = 7, b = 0 and output 7. Updating a before saving b into t scrambles the values.

**A247.** f(1.5) = 0.875 > 0, so the root is in [1, 1.5] [1]. f(1.25) ≈ −0.297 < 0, so the root is in [1.25, 1.5] [1]. f(1.375) ≈ 0.225 > 0, so the root is in [1.25, 1.375] [1]. The final interval has width 0.125 [1].
<!-- id: vce-spec12-ap-16 -->

Explanation: One mark per bisection step with the sign of f, and one for the final interval [1.25, 1.375]. Keeping the wrong half after a sign check is the usual slip.

**A248.** Take a = 9, b = 2, c = 5: m ← 9; b > 9 is false; c > b (5 > 2) is true so m ← 5, and 5 is printed instead of 9 [1]. The error is that c is compared with b instead of with the current maximum [1]. Correct line: if c > m then m ← c [1].
<!-- id: vce-spec12-ap-17 -->

Explanation: One mark for a valid counterexample with its trace, one for identifying c being compared with b instead of m, and one for the corrected line. A counterexample where the algorithm happens to work earns nothing.

**A249.** For d = 2, 3, 4, 5, 6, n mod d is 1, 1, 3, 1, 1, so isPrime stays true [1]. For d = 7, 91 mod 7 = 0 so isPrime ← false [1]. The loop then ends and false is printed (91 = 7 × 13 is not prime) [1].
<!-- id: vce-spec12-ap-18 -->

Explanation: One mark for the remainders at d = 2 to 6, one for d = 7 giving 0, and one for printing false. Continuing the loop after isPrime becomes false ignores the loop condition.

**A250.** t = 1/2, 1/4, 1/8, 1/16 and s = 1/2, 3/4, 7/8, 15/16 [1]. The output is 15/16 [1]. s is a geometric series with a = 1/2, r = 1/2, so it approaches (1/2)/(1 − 1/2) = 1 [1].
<!-- id: vce-spec12-ap-19 -->

Explanation: One mark for the t and s values in the trace, one for the output 15/16, and one for the infinite geometric sum approaching 1. Giving 1 as the output confuses the trace with the limit.

**A251.** C. Finiteness
<!-- id: vce-spec12-ap-20 -->

Explanation: Finiteness (termination) means the algorithm produces its output after a finite number of steps. The tempting choice effectiveness means each step is simple enough to be carried out exactly, which does not by itself prevent an endless loop.

**A252.** B. 10
<!-- id: vce-spec12-ap-21 -->

Explanation: The inner loop runs i times for each i, giving 1 + 2 + 3 + 4 = 10. The tempting answer 16 comes from assuming the inner loop always runs 4 times, but its upper limit depends on i.

**A253.** C. 2
<!-- id: vce-spec12-ap-22 -->

Explanation: Start with x = 4, y = 0. First pass: x becomes 2 and y becomes 0 + 2 = 2. Second pass: x becomes 0 and y becomes 2 + 0 = 2. The condition x > 1 is now false, so the output is 2. The tempting answer 6 comes from adding 4 and 2, but the subtracted value is added to y after x has been updated.

**A254.** D. 9 5
<!-- id: vce-spec12-ap-23 -->

Explanation: The three assignments swap the values: a becomes 14, then b becomes 14 − 9 = 5, then a becomes 14 − 5 = 9, so the output is 9 5. The tempting answer 5 9 assumes the original order is printed, but the variable names stay in place while their values are exchanged.

**A255.** p ← 1 | while 2p ≤ n | p ← 2p | end while | print p. [1] The variable p starts at 2⁰ = 1 and is doubled as long as it stays at most n. [1] When the loop stops, p is a power of 2 with p ≤ n and 2p > n, so p is the largest such power; for n = 20 the loop runs for p = 2, 4, 8, 16 and prints 16. [1]
<!-- id: vce-spec12-ap-24 -->

Explanation: Marks for correct initialisation and loop condition, for doubling inside the loop, and for printing p and explaining why the loop invariant guarantees the largest power.

**A256.** For d = 1, 2, 3 the condition n mod d = 0 holds, so best becomes 1, 2, 3; the loop stops when d = 4 because 16 > 12, and the output is 3. [1] The algorithm prints the largest divisor of n that is less than or equal to √n. [1] For n = 12 this is 3, the smaller member of the factor pair 3 × 4 = 12. [1]
<!-- id: vce-spec12-ap-25 -->

Explanation: Marks for the correct output with the loop stopping at d = 4, for the description as the largest divisor not exceeding √n, and for linking it to the closest factor pair.

**A257.** n takes the values 6, 3, 10, 5, 16, 8, 4, 2, 1 [1] (3 is odd so 3n + 1 = 10 is reached from 3, and so on) [1]. The loop makes 8 changes, so steps = 8 [1]. The largest value reached is 16, so m = 16 and the output is 8, 16 [1].
<!-- id: vce-spec12-ap-c1 -->

Explanation: Four marks: the full sequence 6, 3, 10, 5, 16, 8, 4, 2, 1, correct use of the odd rule, steps = 8, and m = 16. Counting the starting value of 6 as a step gives 9, which is the usual slip.

#### Graph theory

**A258.** B. 8
<!-- id: vce-spec12-gt-1 -->

Explanation: The handshaking lemma says the degree sum is twice the number of edges: 2 + 3 + 3 + 4 + 4 = 16, so there are 8 edges. 16 is the degree sum itself.

**A259.** C. 21
<!-- id: vce-spec12-gt-2 -->

Explanation: Each pair of the 7 vertices is joined once, so there are 7 × 6/2 = 21 edges. 42 counts every edge twice.

**A260.** D. 12
<!-- id: vce-spec12-gt-3 -->

Explanation: Each of the 3 vertices in one part joins all 4 in the other, giving 3 × 4 = 12 edges. 21 is the number of edges of K₇, which also joins vertices within a part.

**A261.** A. 3, 3, 3, 2, 2, 2, 2, 2, 2
<!-- id: vce-spec12-gt-4 -->

Explanation: The first list has three odd degrees, so its sum (21) is odd, which contradicts the handshaking lemma. The other lists have even sums and can each be drawn.

**A262.** B. 6
<!-- id: vce-spec12-gt-5 -->

Explanation: Euler's formula v − e + f = 2 gives 8 − 12 + f = 2, so f = 6. 4 comes from computing e − v and leaving out the 2.

**A263.** C. 7
<!-- id: vce-spec12-gt-6 -->

Explanation: v − 15 + 10 = 2 gives v = 7. 27 comes from adding all the numbers together.

**A264.** C. 24
<!-- id: vce-spec12-gt-7 -->

Explanation: A tree on n vertices has n − 1 edges, so 24. Adding one more edge would create a cycle.

**A265.** C. every vertex has even degree
<!-- id: vce-spec12-gt-8 -->

Explanation: A circuit using every edge once enters and leaves each vertex in pairs, so all degrees are even. Exactly two odd vertices gives an Eulerian trail that is not a circuit.

**A266.** A. It has an Eulerian trail but no Eulerian circuit
<!-- id: vce-spec12-gt-9 -->

Explanation: Exactly two vertices (degrees 1 and 3) are odd, so there is a trail from one to the other that uses every edge, but no circuit.

**A267.** D. visits every vertex exactly once and returns to the start
<!-- id: vce-spec12-gt-10 -->

Explanation: Hamiltonian is about vertices and Eulerian is about edges. Using every edge exactly once describes an Eulerian circuit.

**A268.** B. 10
<!-- id: vce-spec12-gt-11 -->

Explanation: n(n − 1)/2 = 45 gives n² − n − 90 = 0, so (n − 10)(n + 9) = 0 and n = 10.

**A269.** A. 4
<!-- id: vce-spec12-gt-12 -->

Explanation: With no loops or multiple edges, a vertex can be joined to each of the other 4 vertices once. 10 is the largest number of edges, not the largest degree.

**A270.** C. the degree of that vertex
<!-- id: vce-spec12-gt-13 -->

Explanation: Each 1 in the row marks one edge from that vertex, so the row sum is its degree. The sum of all the entries is twice the number of edges.

**A271.** D. 4
<!-- id: vce-spec12-gt-14 -->

Explanation: The entries add to 2 + 3 + 2 + 1 = 8, and each edge appears twice, so there are 4 edges.

**A272.** D. the number of walks of length 2 from i to j
<!-- id: vce-spec12-gt-15 -->

Explanation: Entry (i, j) of A² adds, over every vertex k, the number of edges i to k times the number from k to j, which counts the walks of length 2.

**A273.** B. K₃,₃
<!-- id: vce-spec12-gt-16 -->

Explanation: K₃,₃ has 6 vertices, 9 edges and no triangles; a planar graph with no triangles has at most 2v − 4 = 8 edges. K₄ and K₂,₃ can be drawn without crossings.

**A274.** D. 12
<!-- id: vce-spec12-gt-17 -->

Explanation: For a simple planar graph with v ≥ 3, e ≤ 3v − 6 = 12. 15 is the number of edges of K₆, which is not planar.

**A275.** B. no cycle with an odd number of edges
<!-- id: vce-spec12-gt-18 -->

Explanation: Vertices of a bipartite graph alternate between the two sets along any walk, so returning to the start takes an even number of steps. A graph with no cycles is bipartite, but so is a 4-cycle.

**A276.** A. The cycle C₈
<!-- id: vce-spec12-gt-19 -->

Explanation: An even cycle can be two-coloured alternately. C₅ is an odd cycle, and K₄ and the wheel both contain triangles.

**A277.** A. 9
<!-- id: vce-spec12-gt-20 -->

Explanation: The degree sum is 6 × 3 = 18, so there are 18/2 = 9 edges.

**A278.** A. 26
<!-- id: vce-spec12-gt-21 -->

Explanation: Each tree has one fewer edge than vertices, so the forest has 30 − 4 = 26 edges. 29 is the count for a single tree.

**A279.** B. 6
<!-- id: vce-spec12-gt-22 -->

Explanation: A spanning tree of 9 vertices has 8 edges, so 14 − 8 = 6 edges are removed. 8 is the number that remain.

**A280.** C. The positions of the vertices in the drawing
<!-- id: vce-spec12-gt-23 -->

Explanation: Isomorphic graphs have the same structure under a relabelling, so edge count, degrees and cycle lengths all agree. Only the way they are drawn can differ.

**A281.** D. 11
<!-- id: vce-spec12-gt-24 -->

Explanation: K₆ has 15 edges, and the complement has exactly those missing from the graph: 15 − 4 = 11.

**A282.** B. n odd and at least 3
<!-- id: vce-spec12-gt-25 -->

Explanation: Every vertex of Kₙ has degree n − 1, which is even exactly when n is odd. Kₙ is connected, so that is enough.

**A283.** C. 12
<!-- id: vce-spec12-gt-26 -->

Explanation: Adding the boundary lengths counts every edge twice: 2e = 6 × 4, so e = 12. This is the graph of a cube.

**A284.** A. 7
<!-- id: vce-spec12-gt-27 -->

Explanation: Each arc leaves exactly one vertex, so the out-degrees add to the number of arcs. The in-degrees also add to 7.

**A285.** D. removing it leaves the graph disconnected
<!-- id: vce-spec12-gt-28 -->

Explanation: A bridge is the only link between two parts of the graph, so it lies on no cycle. An edge from a vertex to itself is a loop.

**A286.** C. 15
<!-- id: vce-spec12-gt-29 -->

Explanation: Model people as vertices and handshakes as edges: the degree sum is 30, so there are 15 handshakes. 30 counts each handshake twice.

**A287.** A. K₂,₄
<!-- id: vce-spec12-gt-30 -->

Explanation: In Kₘ,ₙ the degrees are n and m, so both must be even. Only K₂,₄ satisfies this.

**A288.** The sum of the vertex degrees equals twice the number of edges. [1] 5 + 4 + 3 + 2 + 2 = 16, so there are 8 edges. [1]
<!-- id: vce-spec12-gt-31 -->

Explanation: One mark for the statement, one for 8 edges. Giving the degree sum, 16, as the number of edges loses the second mark.

**A289.** The degree sum is 2e, which is even. [1] The even degrees add to an even number, so the odd degrees must also add to an even number. [1] A sum of odd numbers is even only if there is an even number of them. [1]
<!-- id: vce-spec12-gt-32 -->

Explanation: One mark each for the degree sum being even, separating odd from even degrees, and the parity conclusion. Checking a single example is not a proof.

**A290.** e = 12 × 3/2 = 18. [1] f = 2 − v + e = 2 − 12 + 18 = 8. [1]
<!-- id: vce-spec12-gt-33 -->

Explanation: One mark for e = 18, one for 8 faces. Using 36 as the number of edges is the usual error.

**A291.** K₈ has 8 × 7/2 = 28 edges. [1] A tree on 8 vertices has 7 edges, so 21 edges are removed. [1]
<!-- id: vce-spec12-gt-34 -->

Explanation: One mark for 28, one for 21. Stopping at 7, the edges that remain, does not answer the question.

**A292.** K₅ has v = 5 and e = 10. [1] A simple planar graph has e ≤ 3v − 6 = 9, and 10 > 9, so K₅ is not planar. [1]
<!-- id: vce-spec12-gt-35 -->

Explanation: One mark for v and e, one for the comparison and conclusion. Saying a particular drawing has crossings is not enough, since another drawing might not.

**A293.** A simple planar graph with v ≥ 3 has e ≤ 3v − 6 = 15. [1] Since 16 > 15, the graph is not planar. [1]
<!-- id: vce-spec12-gt-36 -->

Explanation: One mark for the bound of 15, one for the conclusion. The bound only rules graphs out; meeting it does not show a graph is planar.

**A294.** The degrees are A 3, B 2, C 3, D 2, so exactly two vertices are odd and a trail exists. [1] For example A–B–C–D–A–C. [1]
<!-- id: vce-spec12-gt-37 -->

Explanation: One mark for the degree argument, one for a trail from A to C (either direction) using all five edges once. A trail that starts at B or D cannot work.

**A295.** A–C–B–D–A. [1]
<!-- id: vce-spec12-gt-38 -->

Explanation: One mark for a cycle that alternates between the parts and visits all four vertices once. A to B is not an edge.

**A296.** A cycle in a bipartite graph alternates between the two parts. [1] It therefore visits equal numbers from each part, but the parts have 2 and 3 vertices. [1]
<!-- id: vce-spec12-gt-39 -->

Explanation: One mark for alternation, one for the unequal part sizes. Saying only that no cycle could be found does not prove there is none.

**A297.** Fix a starting vertex: the other 4 can be ordered in 4! = 24 ways. [1] Each cycle is counted twice, once in each direction, giving 12. [1]
<!-- id: vce-spec12-gt-40 -->

Explanation: One mark for 4! = 24, one for halving to 12. Answering 120 counts every starting point and direction separately.

**A298.** Let there be k leaves, so v = 4 + k and e = 3 + k. [1] Degree sum: 12 + k = 2(3 + k). [1] So k = 6. [1]
<!-- id: vce-spec12-gt-41 -->

Explanation: One mark each for e = v − 1, the handshaking equation and k = 6. Forgetting that a tree has v − 1 edges leaves one equation with two unknowns.

**A299.** Rows: (0, 1, 1), (1, 0, 0), (1, 0, 1). [1]
<!-- id: vce-spec12-gt-42 -->

Explanation: One mark for all nine entries. The matrix must be symmetric, so an entry placed on only one side of the diagonal is wrong.

**A300.** C to C: one walk out and back along each of its 3 edges, so 3. [1] A to B: only A–C–B, so 1. [1]
<!-- id: vce-spec12-gt-43 -->

Explanation: One mark for each count. These are the (C, C) and (A, B) entries of A², and the first is just the degree of C.

**A301.** The degree sum would be 9k, a product of two odd numbers, which is odd. [1] The degree sum must equal 2e, which is even, so no such graph exists. [1]
<!-- id: vce-spec12-gt-44 -->

Explanation: One mark for 9k being odd, one for the contradiction with 2e. Testing only k = 3 does not cover all odd k.

**A302.** Each face has 3 edges and each edge borders 2 faces, so 3f = 2e. [1] Euler: v − e + 2e/3 = 2. [1] So v − e/3 = 2 and e = 3v − 6. [1]
<!-- id: vce-spec12-gt-45 -->

Explanation: One mark each for 3f = 2e, substituting into Euler's formula and rearranging. Assuming e = 3v − 6 and working backwards does not earn the marks.

**A303.** For c components, v − e + f = 1 + c. [1] 9 − 10 + f = 3, so f = 4. [1]
<!-- id: vce-spec12-gt-46 -->

Explanation: One mark for allowing for the two components, one for f = 4. Using v − e + f = 2 gives 3, which is wrong for a disconnected graph.

**A304.** The most edges a disconnected graph can have is K₉ plus an isolated vertex: 36 edges. [1] So 37 edges guarantee it is connected. [1]
<!-- id: vce-spec12-gt-47 -->

Explanation: One mark for the extreme disconnected case of 36 edges, one for 37. Answering 9 gives the fewest edges a connected graph can have, which guarantees nothing.

**A305.** With n vertices the possible degrees are 0 to n − 1. [1] Degrees 0 and n − 1 cannot both occur, since one vertex joins nothing and another joins everything. [1] So at most n − 1 different degrees are shared by n vertices, and by the pigeonhole principle two are equal. [1]
<!-- id: vce-spec12-gt-48 -->

Explanation: One mark each for the range, excluding 0 with n − 1, and the pigeonhole step. Missing the middle step leaves n values for n vertices, which proves nothing.

**A306.** The complement has 21 − 12 = 9 edges. [1] It is K₃ and K₄ as two separate components. [1]
<!-- id: vce-spec12-gt-49 -->

Explanation: One mark for 9 edges, one for the two complete graphs. Edges between the parts are exactly the ones removed.

**A307.** The graph and its complement share the 10 edges of K₅ equally, so it has 5 edges. [1] The cycle C₅ is an example. [1]
<!-- id: vce-spec12-gt-50 -->

Explanation: One mark for 5 edges, one for a valid example. The complement of C₅ is the other five chords, which form another 5-cycle.

**A308.** Each added edge can fix two odd vertices, so 3 edges. [1]
<!-- id: vce-spec12-gt-51 -->

Explanation: One mark for 3, allowing repeated edges. Adding one edge per odd vertex gives 6, which is not the fewest.

**A309.** Teams are vertices and matches are edges of K₉. [1] There are 9 × 8/2 = 36 matches. [1]
<!-- id: vce-spec12-gt-52 -->

Explanation: One mark for identifying K₉, one for 36. 72 counts each match once for each team.

**A310.** Every face has at least 4 edges, so 2e ≥ 4f, giving f ≤ e/2. [1] Euler: 2 = v − e + f ≤ v − e/2. [1] So e ≤ 2v − 4. [1]
<!-- id: vce-spec12-gt-53 -->

Explanation: One mark each for the face inequality, substituting into Euler's formula and rearranging. Using 3 edges per face gives the weaker bound 3v − 6.

**A311.** e = v + f − 2 = 10. [1] A simple planar graph on 5 vertices has at most 3 × 5 − 6 = 9 edges, so it must have a loop or a multiple edge. [1]
<!-- id: vce-spec12-gt-54 -->

Explanation: One mark for e = 10, one for comparing with 9 and concluding. Euler's formula itself still holds for graphs with loops and multiple edges.

**A312.** A walking tour of five sites
<!-- id: vce-spec12-gt-m1 -->
*Multi-part question · 5 marks*

**a.** \(A\): 2, \(B\): 3, \(C\): 4, \(D\): 3, \(E\): 2 *(1 mark)*

1. Count the paths at each site: \(A\) 2, \(B\) 3, \(C\) 4, \(D\) 3, \(E\) 2 (sum \(14 = 2 \times 7\)). *(1 mark)*

Common mistake: Missing one of the four paths at \(C\).

Topic: Graph theory (vce-spec12-graph-theory)

**b.** Exactly two vertices, \(B\) and \(D\), have odd degree. *(2 marks)*

1. Exactly two vertices have odd degree, so an Eulerian trail exists. *(1 mark)*
2. A circuit needs every degree even, and \(B\) and \(D\) are odd. *(1 mark)*

Common mistake: Saying a circuit is impossible because the number of edges is odd.

Topic: Graph theory (vce-spec12-graph-theory)

**c.** For example \(B\,A\,C\,B\,D\,C\,E\,D\) *(1 mark)*

1. Start at an odd vertex: \(B, A, C, B, D, C, E, D\) uses all seven paths once. *(1 mark)*

Common mistake: Starting at \(A\), which has even degree.

Topic: Graph theory (vce-spec12-graph-theory)

**d.** For example \(A\,B\,D\,E\,C\,A\) *(1 mark)*

1. \(A, B, D, E, C, A\) visits each site once and returns, using only listed paths. *(1 mark)*

Common mistake: Repeating a site in the middle of the cycle.

Topic: Graph theory (vce-spec12-graph-theory)

**A313.** Faces of a planar graph
<!-- id: vce-spec12-gt-m2 -->
*Multi-part question · 5 marks*

**a.** 17 *(1 mark)*

1. Degree sum \(= 4 \times 4 + 6 \times 3 = 34\), so \(e = 17\). *(1 mark)*

Common mistake: Giving the degree sum, 34.

Topic: Graph theory (vce-spec12-graph-theory)

**b.** 9 *(2 marks)*

1. Use \(v - e + f = 2\). *(1 mark)*
2. \(10 - 17 + f = 2\), so \(f = 9\). *(1 mark)*

Common mistake: Leaving out the outer face, giving 8.

Topic: Graph theory (vce-spec12-graph-theory)

**c.** 8 *(1 mark)*

1. A spanning tree has \(10 - 1 = 9\) edges, so \(17 - 9 = 8\) are removed. *(1 mark)*

Common mistake: Giving 9, the number of edges kept.

Topic: Graph theory (vce-spec12-graph-theory)

**d.** It is one less than the number of faces. *(1 mark)*

1. Each removed edge merges two faces, and a tree has only one face, so \(9 - 1 = 8\) edges are removed. *(1 mark)*

Common mistake: Calling it a coincidence, when it holds for every connected planar graph.

Topic: Graph theory (vce-spec12-graph-theory)

**A314.** Counting walks with an adjacency matrix
<!-- id: vce-spec12-gt-m3 -->
*Multi-part question · 5 marks*

**a.** Rows \((0,1,1,0)\), \((1,0,1,0)\), \((1,1,0,1)\), \((0,0,1,0)\) *(1 mark)*

1. Enter 1 for each edge, symmetrically: rows \((0,1,1,0)\), \((1,0,1,0)\), \((1,1,0,1)\), \((0,0,1,0)\). *(1 mark)*

Common mistake: Recording each edge on one side of the diagonal only.

Topic: Graph theory (vce-spec12-graph-theory)

**b.** \((2, 1, 1, 1)\) *(2 marks)*

1. Multiply row 1 of \(M\) by each column of \(M\): this adds rows 2 and 3 of \(M\). *(1 mark)*
2. \((1,0,1,0) + (1,1,0,1) = (2,1,1,1)\). *(1 mark)*

Common mistake: Squaring the entries of row 1.

Topic: Graph theory (vce-spec12-graph-theory)

**c.** 2 *(2 marks)*

1. Multiply row 1 of \(M^2\) by column 1 of \(M\): \(2(0) + 1(1) + 1(1) + 1(0)\). *(1 mark)*
2. The total is 2, the triangle \(1231\) in each direction. *(1 mark)*

Common mistake: Counting the triangle once and forgetting its reverse.

Topic: Graph theory (vce-spec12-graph-theory)

**A315.** Designing a computer network
<!-- id: vce-spec12-gt-m4 -->
*Multi-part question · 6 marks*

**a.** 5 cables, forming a tree *(2 marks)*

1. A connected graph on 6 vertices needs at least 5 edges. *(1 mark)*
2. A connected graph with 5 edges on 6 vertices is a tree. *(1 mark)*

Common mistake: Using 6 cables in a ring, which has one more than necessary.

Topic: Graph theory (vce-spec12-graph-theory)

**b.** Every edge of a tree is a bridge. *(1 mark)*

1. A tree has no cycles, so there is only one route between two computers and removing any edge disconnects it. *(1 mark)*

Common mistake: Saying only some cables matter.

Topic: Graph theory (vce-spec12-graph-theory)

**c.** 6 *(2 marks)*

1. Every vertex needs degree at least 2, so there are at least \(6 \times 2 / 2 = 6\) cables. *(1 mark)*
2. The cycle \(C_6\) achieves this: removing one edge leaves a path. *(1 mark)*

Common mistake: Giving the bound without showing that 6 cables are enough.

Topic: Graph theory (vce-spec12-graph-theory)

**d.** 15 *(1 mark)*

1. \(K_6\) has \(6 \times 5 / 2 = 15\) edges. *(1 mark)*

Common mistake: Giving 30 by counting each cable from both ends.

Topic: Graph theory (vce-spec12-graph-theory)

**A316.** n = 1: one vertex and 0 edges, so true. [1] Assume every tree with k vertices has k − 1 edges. [1] Take a tree with k + 1 vertices and remove a degree-1 vertex and its edge; what remains is connected with no cycles, so it is a tree on k vertices with k − 1 edges. [1] Restoring the leaf gives k edges, which is (k + 1) − 1, so the result holds for all n. [1]
<!-- id: vce-spec12-gt-c1 -->

Explanation: One mark each for the base case, the hypothesis, removing a leaf while justifying that a tree remains, and the conclusion. Building a larger tree by adding a leaf does not show every tree arises that way.

**A317.** Colour each edge of K₆ red (friends) or blue (strangers). [1] A vertex A has 5 edges, so at least 3 share a colour, say red, going to B, C and D. [1] If any edge among B, C, D is red, it forms a red triangle with A. [1] Otherwise BCD is a blue triangle, so a one-coloured triangle always exists. [1]
<!-- id: vce-spec12-gt-c2 -->

Explanation: One mark each for the model, the pigeonhole step, the red case and the blue case. Checking one particular friendship pattern does not prove the result.

#### Sequences, series and recurrence relations

**A318.** C. 77
<!-- id: vce-spec12-ss-1 -->

Explanation: 4d = 33 − 17 = 16 so d = 4 and u₁ = 17 − 16 = 1. Then u₂₀ = 1 + 19 × 4 = 77. 81 uses 20d instead of 19d.

**A319.** A. 765
<!-- id: vce-spec12-ss-2 -->

Explanation: S₈ = 3(2⁸ − 1)/(2 − 1) = 3 × 255 = 765. 768 is just u₉/2, i.e. 3 × 2⁸ without subtracting.

**A320.** D. 18
<!-- id: vce-spec12-ss-3 -->

Explanation: r = 1/3, so S∞ = 12/(1 − 1/3) = 12 × 3/2 = 18. 16 is just 12 + 4.

**A321.** B. −1/2 < x < 1/2
<!-- id: vce-spec12-ss-4 -->

Explanation: The common ratio is 2x, and convergence needs |2x| < 1, i.e. −1/2 < x < 1/2. The condition is on both sides, so x < 1/2 alone is not enough.

**A322.** B. 51
<!-- id: vce-spec12-ss-5 -->

Explanation: Σ3k = 3 × 21 = 63 and Σ2 = 12, giving 51. 63 forgets to subtract 12.

**A323.** D. 11
<!-- id: vce-spec12-ss-6 -->

Explanation: u₂ = 2(4) − 3 = 5, u₃ = 2(5) − 3 = 7, u₄ = 2(7) − 3 = 11. The option 7 is u₃, one term too early.

**A324.** A. 21
<!-- id: vce-spec12-ss-7 -->

Explanation: The terms are 2, 3, 5, 8, 13, 21, so u₆ = 21. 13 is u₅.

**A325.** C. $570
<!-- id: vce-spec12-ss-8 -->

Explanation: S₁₂ = (12/2)(2 × 20 + 11 × 5) = 6 × 95 = 570. 1140 forgets the factor 1/2.

**A326.** C. 40 m
<!-- id: vce-spec12-ss-9 -->

Explanation: Rebound heights 6, 3.6, … sum to 6/0.4 = 15 m, each travelled up and down: 30 m, plus the initial 10 m drop gives 40 m. 30 m forgets the first fall.

**A327.** A. 2
<!-- id: vce-spec12-ss-10 -->

Explanation: r³ = 486/18 = 27 so r = 3, and u₁ = 18/r² = 2. 6 is u₂.

**A328.** D. 24
<!-- id: vce-spec12-ss-11 -->

Explanation: 99 = 7 + (n − 1) × 4 gives n − 1 = 23, so n = 24. Dividing 92 by 4 gives 23 intervals, not terms.

**A329.** B. 12
<!-- id: vce-spec12-ss-12 -->

Explanation: In the long run uₙ₊₁ = uₙ = L, so L = 0.5L + 6, giving L = 12. 6 is the constant term only.

**A330.** u₁ = S₁ = 1 × 4/2 = 2 [1]. S₄ = 4 × 13/2 = 26 and S₅ = 5 × 16/2 = 40 [1]. u₅ = S₅ − S₄ = 14 [1].
<!-- id: vce-spec12-ss-13 -->

Explanation: One mark for u₁ = S₁ = 2, one for S₄ = 26 and S₅ = 40, and one for u₅ = S₅ − S₄ = 14. Substituting n = 5 into Sₙ and calling that u₅ confuses a sum with a term.

**A331.** ar = 6 and a/(1 − r) = 27, so a = 27(1 − r) [1]. Then 27r(1 − r) = 6, so 9r² − 9r + 2 = 0 [1]. (3r − 1)(3r − 2) = 0, so r = 1/3 or 2/3 [1]. Both satisfy |r| < 1, giving a = 18 (r = 1/3) or a = 9 (r = 2/3) [1].
<!-- id: vce-spec12-ss-14 -->

Explanation: One mark for both equations, one for reducing to 9r² − 9r + 2 = 0, one for r = 1/3 or 2/3, and one for the matching first terms 18 and 9 with |r| < 1 checked. Giving only one solution loses the last mark.

**A332.** uₙ₊₁ = 1.01uₙ − 300 [1]. u₁ = 1.01 × 10 000 − 300 = 9800 [1]. u₂ = 1.01 × 9800 − 300 = 9598, so the balance is $9598 [1].
<!-- id: vce-spec12-ss-15 -->

Explanation: One mark for uₙ₊₁ = 1.01uₙ − 300, then one each for u₁ = 9800 and u₂ = 9598. Subtracting the repayment before adding interest changes the recurrence and the values.

**A333.** tₙ₊₁ − tₙ = (5 − 3(n + 1)) − (5 − 3n) = −3, a constant, so it is arithmetic [1]. t₁ = 2 and d = −3 [1]. S₂₀ = (20/2)(2 × 2 + 19 × (−3)) = 10 × (−53) = −530 [1].
<!-- id: vce-spec12-ss-16 -->

Explanation: One mark for showing tₙ₊₁ − tₙ = −3 is constant, one for t₁ = 2 and d = −3, and one for S₂₀ = −530. Using t₀ = 5 as the first term is the common slip.

**A334.** The first term is 3 × 2/5 = 6/5 and the common ratio is 2/5 [1]. Since |r| < 1, S∞ = (6/5)/(1 − 2/5) = (6/5)/(3/5) = 2 [1].
<!-- id: vce-spec12-ss-17 -->

Explanation: First mark: first term 6/5 and ratio 2/5. Second mark: S∞ = 2, with |r| < 1 noted. Using 3 as the first term forgets that the sum starts at k = 1.

**A335.** (x + 1)² = (x − 2)(3x + 3) [1]. This gives 2x² − 5x − 7 = 0, so (2x − 7)(x + 1) = 0 [1]. x = −1 gives terms −3, 0, 0, which is not geometric, so x = 7/2 (terms 3/2, 9/2, 27/2, r = 3) [1].
<!-- id: vce-spec12-ss-18 -->

Explanation: One mark for (x + 1)² = (x − 2)(3x + 3), one for solving to x = 7/2 or −1, and one for rejecting −1 because it gives zero terms. Keeping both solutions loses the final mark.

**A336.** This is geometric with a = 200 and r = 1.5 [1]. S₄ = 200(1.5⁴ − 1)/0.5 = 400 × 4.0625 = $1625 [1].
<!-- id: vce-spec12-ss-19 -->

Explanation: First mark: recognise a geometric series with a = 200 and r = 1.5. Second mark: S₄ = 200(1.5⁴ − 1)/0.5 = 1625. Treating it as arithmetic (adding a fixed 100 each month) gives the wrong total.

**A337.** A. The 4th term
<!-- id: vce-spec12-ss-20 -->

Explanation: The terms are 12, 7, 2, −3, …, so uₙ = 12 − 5(n − 1) is first negative when 12 − 5(n − 1) < 0, that is n > 3.4, so n = 4. The tempting choice of the 3rd term comes from reading the sequence as 12, 7, 2 and mistaking 2 for being below zero.

**A338.** C. 16/3
<!-- id: vce-spec12-ss-21 -->

Explanation: Since |−1/2| < 1, the sum to infinity is a/(1 − r) = 8/(1 + 1/2) = 8/(3/2) = 16/3. The tempting answer 16 uses 8/(1 − 1/2) and ignores the negative sign of the ratio.

**A339.** D. 0 < x < 2
<!-- id: vce-spec12-ss-22 -->

Explanation: The common ratio is 1 − x, and a sum to infinity exists exactly when |1 − x| < 1, which rearranges to 0 < x < 2. The tempting choice −1 < x < 1 is the condition on the ratio itself, not on x.

**A340.** B. 210
<!-- id: vce-spec12-ss-23 -->

Explanation: The common difference is (27 − 11)/(7 − 3) = 4, so u₁ = 11 − 2 × 4 = 3 and u₁₀ = 3 + 9 × 4 = 39. The sum is 10 × (3 + 39)/2 = 210. The tempting answer 420 is twice the correct sum, from forgetting to divide by 2 in the arithmetic series formula.

**A341.** Dividing, u₅/u₂ = r³ = 48/6 = 8, so r = 2 and u₁ = 6/2 = 3. [1] Then Sₙ = 3(2ⁿ − 1)/1 = 3(2ⁿ − 1). [1] We need 3(2ⁿ − 1) > 700, so 2ⁿ > 234.3…; since 2⁷ = 128 and 2⁸ = 256, the least n is 8, and S₈ = 3 × 255 = 765. [1]
<!-- id: vce-spec12-ss-24 -->

Explanation: Marks for finding r = 2 and u₁ = 3, for the correct sum formula, and for solving the inequality to get n = 8.

**A342.** Here a = 4 and d = 5, so Sₙ = n/2 (2 × 4 + (n − 1) × 5) = n(5n + 3)/2. [1] We need n(5n + 3)/2 > 500, that is 5n² + 3n − 1000 > 0. [1] Solving 5n² + 3n − 1000 = 0 gives n ≈ 13.85 (the negative root is rejected), so the least integer is n = 14; check: S₁₃ = 13 × 68/2 = 442 and S₁₄ = 14 × 73/2 = 511. [1]
<!-- id: vce-spec12-ss-25 -->

Explanation: Marks for the correct sum formula, for forming and solving the quadratic inequality, and for identifying n = 14 with a check.

**A343.** vₙ₊₁ = uₙ₊₁ − 2 = 3uₙ − 6 = 3(uₙ − 2) = 3vₙ [1]. v₁ = 5 − 2 = 3 [1]. So vₙ is geometric with a = 3, r = 3: vₙ = 3ⁿ, hence uₙ = 3ⁿ + 2 [1]. u₆ = 729 + 2 = 731 [1].
<!-- id: vce-spec12-ss-c1 -->

Explanation: One mark each: show vₙ₊₁ = 3vₙ, find v₁ = 3, deduce uₙ = 3ⁿ + 2, and compute u₆ = 731. Writing vₙ = 3 × 3ⁿ is an off-by-one error in the power.

#### Recurrence relations and finance

**A344.** D. 31
<!-- id: vce-spec12-recurrence-relations-and-finance-1 -->

Explanation: u₁ = 7, u₂ = 15 and u₃ = 31.

**A345.** C. L₀ = 20 000, Lₙ₊₁ = 1.005Lₙ − 400
<!-- id: vce-spec12-recurrence-relations-and-finance-2 -->

Explanation: Interest of 0.5% multiplies the balance by 1.005. The repayment is then taken off.

**A346.** A. $19 398.50
<!-- id: vce-spec12-recurrence-relations-and-finance-3 -->

Explanation: L₁ = 20 100 − 400 = 19 700. L₂ = 19 798.50 − 400 = 19 398.50.

**A347.** C. 20
<!-- id: vce-spec12-recurrence-relations-and-finance-4 -->

Explanation: A constant sequence needs u = 0.6u + 8, so 0.4u = 8 and u = 20.

**A348.** A. The terms approach 4, from alternate sides
<!-- id: vce-spec12-recurrence-relations-and-finance-5 -->

Explanation: The fixed value is u = 6/1.5 = 4. The distance from 4 is multiplied by −0.5 each time, so it shrinks and changes sign. (If u₀ = 4, all terms equal 4.)

**A349.** C. uₙ = 3 × 3ⁿ + 2
<!-- id: vce-spec12-recurrence-relations-and-finance-6 -->

Explanation: The fixed value is 2. uₙ − 2 = 3ⁿ(u₀ − 2) = 3 × 3ⁿ. Check: u₁ = 11 = 3 × 5 − 4.

**A350.** B. $1600
<!-- id: vce-spec12-recurrence-relations-and-finance-7 -->

Explanation: The amount taken out must equal the interest: 0.004 × 400 000 = 1600.

**A351.** F₀ = 1000 and Fₙ₊₁ = 0.8Fₙ + 500. In the long term, F = 0.8F + 500, so 0.2F = 500 and F = 2500.
<!-- id: vce-spec12-recurrence-relations-and-finance-8 -->

Explanation: The long-term value doesn’t depend on the starting number.

**A352.** Fₙ₊₁ − 2500 = 0.8Fₙ − 2000 = 0.8(Fₙ − 2500), so Fₙ − 2500 is geometric with first term 1000 − 2500 = −1500. So Fₙ = 2500 − 1500 × 0.8ⁿ. Fₙ > 2000 needs 0.8ⁿ < 1/3. 0.8⁴ = 0.4096 and 0.8⁵ = 0.32768, so it first happens after 5 years.
<!-- id: vce-spec12-recurrence-relations-and-finance-9 -->

Explanation: Subtracting the fixed value turns the relation into a geometric sequence.

**A353.** V₀ = 5000 and Vₙ₊₁ = 1.04Vₙ + 1000. The fixed value is V = 1000/(1 − 1.04) = −25 000. So Vₙ = 1.04ⁿ(5000 + 25 000) − 25 000 = 30 000 × 1.04ⁿ − 25 000.
<!-- id: vce-spec12-recurrence-relations-and-finance-10 -->

Explanation: Check: V₁ = 31 200 − 25 000 = 6200 = 5000 × 1.04 + 1000.

**A354.** 7 = 2a + b and 22 = 7a + b. Subtracting gives 15 = 5a, so a = 3 and b = 1. Then u₃ = 3 × 22 + 1 = 67.
<!-- id: vce-spec12-recurrence-relations-and-finance-11 -->

Explanation: Two pairs of neighbouring terms give two equations.

**A355.** L₃ = 10 000 × 1.1³ − R(1.1² + 1.1 + 1) = 0. So 13 310 = 3.31R, and R = 13 310/3.31 = 4021.148… . Each repayment is $4021.15.
<!-- id: vce-spec12-recurrence-relations-and-finance-12 -->

Explanation: The repayments form a geometric series. The total repaid is about $12 063.44.

**A356.** For n = 0: a⁰u₀ + 0 = u₀, so the formula is true. Assume that it is true for n = k. Then uₖ₊₁ = a(aᵏu₀ + b(aᵏ − 1)/(a − 1)) + b = aᵏ⁺¹u₀ + b(aᵏ⁺¹ − a + a − 1)/(a − 1) = aᵏ⁺¹u₀ + b(aᵏ⁺¹ − 1)/(a − 1). This is the formula for n = k + 1. So it is true for all integers n ≥ 0 by induction.
<!-- id: vce-spec12-recurrence-relations-and-finance-c1 -->

Explanation: State the assumption clearly, and show where you use it.

### Combinatorics

#### Counting principles and permutations

**A357.** A. 60
<!-- id: vce-spec12-cp-1 -->

Explanation: By the multiplication principle, 3 × 5 × 4 = 60. Adding (3 + 5 + 4 = 12) is only right when choosing one item from the whole list.

**A358.** C. n(n + 1)
<!-- id: vce-spec12-cp-2 -->

Explanation: (n + 1)! = (n + 1)(n)(n − 1)!, so the ratio is (n + 1)n. n² − 1 would come from cancelling incorrectly as (n + 1)(n − 1).

**A359.** D. 336
<!-- id: vce-spec12-cp-3 -->

Explanation: ⁸P₃ = 8 × 7 × 6 = 336. 56 is ⁸C₃, which ignores order.

**A360.** B. 50 400
<!-- id: vce-spec12-cp-4 -->

Explanation: There are 10 letters with S × 3, T × 3 and I × 2, so 10!/(3! × 3! × 2!) = 50 400. 100 800 forgets to divide by 2! for the repeated I.

**A361.** B. 48
<!-- id: vce-spec12-cp-5 -->

Explanation: Treat A and B as one block: 4! = 24 arrangements, times 2 for the order inside the block, giving 48. 24 forgets the internal order.

**A362.** D. 120
<!-- id: vce-spec12-cp-6 -->

Explanation: Fix one person; the other 5 can be arranged in 5! = 120 ways. 720 treats the seats as distinguishable.

**A363.** A. 5040
<!-- id: vce-spec12-cp-7 -->

Explanation: 10 × 9 × 8 × 7 = 5040. 10 000 allows repeats.

**A364.** C. 26³ × 10 × 9 × 8
<!-- id: vce-spec12-cp-8 -->

Explanation: Letters: 26 × 26 × 26. Digits with no repeats: 10 × 9 × 8. The other options apply the repeat rule to the wrong part.

**A365.** D. 60
<!-- id: vce-spec12-cp-9 -->

Explanation: The last digit can be 2, 4 or 6 (3 ways), then 5 and 4 choices for the others: 3 × 5 × 4 = 60. 120 counts all 3-digit numbers, not just the even ones.

**A366.** B. 480
<!-- id: vce-spec12-cp-10 -->

Explanation: Total 6! = 720 minus those with A, B together, 2 × 5! = 240, giving 480. 240 is the number of arrangements with A and B together.

**A367.** A. 8
<!-- id: vce-spec12-cp-11 -->

Explanation: ⁿP₂ = n(n − 1) = 56, so n = 8 (n = −7 is rejected). 28 is ⁸C₂ rather than n.

**A368.** C. 10
<!-- id: vce-spec12-cp-12 -->

Explanation: Fix B first; the remaining letters A, N, A, N, A can be arranged in 5!/(3! × 2!) = 10 ways. 60 is the total for all six letters.

**A369.** (n + 2)!/n! = (n + 2)(n + 1) [1] and n!/(n − 1)! = n. The difference is n² + 3n + 2 − n = n² + 2n + 2 [1].
<!-- id: vce-spec12-cp-13 -->

Explanation: First mark: simplify each factorial ratio to (n + 2)(n + 1) and n. Second mark: n² + 2n + 2. Cancelling factorials as if they were ordinary fractions, (n + 2)/n, is the classic error.

**A370.** (a) Treat the maths books as a block: 5! arrangements of 5 items [1], times 3! inside the block, 120 × 6 = 720 [1]. (b) Two blocks in 2! orders, 3! and 4! inside: 2 × 6 × 24 = 288 [1].
<!-- id: vce-spec12-cp-14 -->

Explanation: Two marks for part (a): 5! × 3! = 720. One mark for part (b): 2! × 3! × 4! = 288. Forgetting the internal arrangements of each block is the usual slip.

**A371.** The first digit must be 5, 6, 7, 8 or 9, so 5 choices [1]. The remaining three places have 8, 7 and 6 choices: 5 × 8 × 7 × 6 = 1680 [1].
<!-- id: vce-spec12-cp-15 -->

Explanation: First mark: 5 choices for the leading digit. Second mark: 5 × 8 × 7 × 6 = 1680. Including 0 as a digit, or allowing 5000 itself, misreads the conditions.

**A372.** Treat A and B as one block, giving 7 units in a circle: (7 − 1)! = 720 arrangements [1]. A and B can swap inside the block, so 720 × 2 = 1440 [1].
<!-- id: vce-spec12-cp-16 -->

Explanation: First mark: treat A and B as one unit and use (7 − 1)! = 720 for a circle. Second mark: multiply by 2 for the swap. Using 7! instead of 6! ignores rotational symmetry.

**A373.** (a) 8 letters with A × 2 and L × 3: 8!/(2! × 3!) = 3360 [1] [1]. (b) Treat AA as one block: 7 units with L × 3, giving 7!/3! = 840 [1] [1].
<!-- id: vce-spec12-cp-17 -->

Explanation: Two marks for part (a): 8!/(2! × 3!) = 3360. Two for part (b): with AA as a block, 7!/3! = 840. Dividing by 2! again in part (b) double-counts the repeated A.

**A374.** (a) 26 × 26 × 10 × 9 × 8 = 676 × 720 [1] = 486 720 [1]. (b) 26 × 25 × 720 = 468 000 [1].
<!-- id: vce-spec12-cp-18 -->

Explanation: Two marks for part (a): 26² × 10 × 9 × 8 = 486 720. One for part (b): 26 × 25 × 720 = 468 000. Using 10³ for the digits ignores the 'all different' condition.

**A375.** The line starts with a boy or a girl, 2 ways [1]. The boys can be placed in 3! ways and the girls in 3! ways, so 2 × 6 × 6 = 72 [1].
<!-- id: vce-spec12-cp-19 -->

Explanation: First mark: two possible patterns (boy first or girl first). Second mark: 2 × 3! × 3! = 72. Leaving out the factor of 2 gives 36.

**A376.** C. 120
<!-- id: vce-spec12-cp-20 -->

Explanation: Fix one plant to remove rotational duplicates and arrange the other five, giving (6 − 1)! = 120. The tempting answer 720 is 6!, which counts each circular arrangement six times, once for each possible starting position.

**A377.** D. 336
<!-- id: vce-spec12-cp-21 -->

Explanation: The three positions are different, so the choices are ordered: ⁸P₃ = 8 × 7 × 6 = 336. The tempting answer 56 is ⁸C₃, which would count only the set of three people and ignore which one holds which position.

**A378.** C. 720
<!-- id: vce-spec12-cp-22 -->

Explanation: All six letters are different, and we arrange 5 of them in order, giving ⁶P₅ = 6 × 5 × 4 × 3 × 2 = 720. The tempting answer 120 is 5!, which fixes which five letters are used instead of choosing them first.

**A379.** A. 72
<!-- id: vce-spec12-cp-23 -->

Explanation: The first digit must be 4, 5 or 6 (3 choices), and the remaining three places are filled from the other four digits in 4 × 3 × 2 = 24 ways, giving 3 × 24 = 72. The tempting answer 120 is ⁵P₄, which includes numbers starting with 2 or 3 that are below 4000.

**A380.** First seat the 4 girls in a row, which can be done in 4! = 24 ways. [1] This creates 5 gaps (before, between and after the girls) in which to place the boys. [1] The 4 boys must occupy 4 of these 5 gaps, one boy per gap, which can be done in ⁵P₄ = 5 × 4 × 3 × 2 = 120 ways. The total is therefore 24 × 120 = 2880. [1]
<!-- id: vce-spec12-cp-24 -->

Explanation: Marks for seating the girls, for identifying the five gaps, and for placing the boys in the gaps and multiplying to get 2880.

**A381.** There are 7 letters with two Ls and two Os, so the total number of arrangements is 7!/(2! × 2!) = 1260. [1] If the two Ls are treated as one block, there are 6 objects including two Os, giving 6!/2! = 360 arrangements with the Ls together. [1] Therefore the number with the Ls apart is 1260 − 360 = 900. [1] Each arrangement is counted correctly because the block method uniquely identifies the arrangements where the two Ls are adjacent. [1]
<!-- id: vce-spec12-cp-25 -->

Explanation: Marks for the total with repeated letters divided out, for the block count of 360, for subtracting to get 900, and for justifying the complement method.

**A382.** ARRANGE has 7 letters with A × 2 and R × 2, so the total is 7!/(2! × 2!) = 1260 [1]. With the Rs together (block RR) there are 6 units with A × 2: 6!/2! = 360 [1]. Subtract: 1260 − 360 [1] = 900 [1].
<!-- id: vce-spec12-cp-c1 -->

Explanation: One mark for the total 1260, one for the RR-together count 360, and two for subtracting to 900. Forgetting to divide by 2! for the repeated A in either count is the common error.

#### Combinations and the binomial theorem

**A383.** D. 35
<!-- id: vce-spec12-cb-1 -->

Explanation: ⁷C₃ = 7 × 6 × 5/(3 × 2 × 1) = 35. 210 is ⁷P₃, which counts order.

**A384.** B. 66
<!-- id: vce-spec12-cb-2 -->

Explanation: ¹²C₁₀ = ¹²C₂ = 12 × 11/2 = 66. 132 is ¹²P₂, which does not divide by 2!.

**A385.** A. 126
<!-- id: vce-spec12-cb-3 -->

Explanation: ⁹C₄ = 9 × 8 × 7 × 6/24 = 126. 3024 is ⁹P₄, where order matters.

**A386.** C. 74
<!-- id: vce-spec12-cb-4 -->

Explanation: Total ⁹C₃ = 84, minus the all-male groups ⁵C₃ = 10, gives 74. 84 includes the all-male groups.

**A387.** C. 252
<!-- id: vce-spec12-cb-5 -->

Explanation: By Pascal's identity, ¹⁰C₅ = ⁹C₄ + ⁹C₅ = 252. 126 would be only one of the two terms.

**A388.** A. 10
<!-- id: vce-spec12-cb-6 -->

Explanation: The row sum is 2ⁿ, and 2¹⁰ = 1024, so n = 10. 2⁹ = 512 and 2¹¹ = 2048.

**A389.** D. 80
<!-- id: vce-spec12-cb-7 -->

Explanation: The term is ⁵C₃(2x)³ = 10 × 8x³ = 80x³. 10 forgets the factor 2³.

**A390.** B. 60x⁴
<!-- id: vce-spec12-cb-8 -->

Explanation: The term is ⁶C₂ x⁴ 2² = 15 × 4 x⁴ = 60x⁴. 15x⁴ omits 2², and 120x⁴ uses 2³.

**A391.** B. 10
<!-- id: vce-spec12-cb-9 -->

Explanation: n(n − 1)/2 = 45 gives n(n − 1) = 90, so n = 10. 45 is the value, not n.

**A392.** D. 120
<!-- id: vce-spec12-cb-10 -->

Explanation: ⁴C₂ × ⁶C₃ = 6 × 20 = 120. The two choices are independent, so multiply them; 210 is ¹⁰C₄, which ignores the condition on girls.

**A393.** C. 1
<!-- id: vce-spec12-cb-11 -->

Explanation: Substitute x = 1: (2 − 1)⁶ = 1. 64 comes from using 2⁶ as if the row sum applied.

**A394.** A. 54
<!-- id: vce-spec12-cb-12 -->

Explanation: The term is ⁴C₂ x² (−3)² = 6 × 9 x² = 54x². The sign is positive because (−3)² = 9.

**A395.** The binomial coefficients are 1, 4, 6, 4, 1 [1]. The terms are (2x)⁴, 4(2x)³(−1), 6(2x)²(−1)², 4(2x)(−1)³, (−1)⁴ [1]. So (2x − 1)⁴ = 16x⁴ − 32x³ + 24x² − 8x + 1 [1].
<!-- id: vce-spec12-cb-13 -->

Explanation: One mark for coefficients 1, 4, 6, 4, 1, one for the terms with alternating signs, and one for the simplified expansion. Forgetting to raise the 2 to each power (writing 2x⁴ instead of 16x⁴) is the usual error.

**A396.** The general term is ⁹Cᵣ (x²)⁹⁻ʳ (1/x)ʳ = ⁹Cᵣ x¹⁸⁻³ʳ [1]. Independent of x means 18 − 3r = 0, so r = 6 [1]. The term is ⁹C₆ = 84 [1].
<!-- id: vce-spec12-cb-14 -->

Explanation: One mark for the general term with power 18 − 3r, one for r = 6, and one for ⁹C₆ = 84. Writing the power as 18 − r forgets that 1/x contributes −r.

**A397.** ⁿCᵣ + ⁿCᵣ₊₁ = n!/(r!(n − r)!) + n!/((r + 1)!(n − r − 1)!). Use the common denominator (r + 1)!(n − r)! [1]: = n![(r + 1) + (n − r)]/((r + 1)!(n − r)!) [1] = n!(n + 1)/((r + 1)!(n − r)!) = (n + 1)!/((r + 1)!(n − r)!) = ⁿ⁺¹Cᵣ₊₁ [1].
<!-- id: vce-spec12-cb-15 -->

Explanation: One mark for the common denominator, one for combining numerators to n!(n + 1), and one for recognising (n + 1)! and the result. Verifying with numbers isn't a proof.

**A398.** Total teams: ⁷C₄ = 35 [1]. Teams with fewer than 2 girls: 1 girl and 3 boys, ⁴C₁ × ³C₃ = 4 (0 girls is impossible) [1]. So 35 − 4 = 31 [1].
<!-- id: vce-spec12-cb-16 -->

Explanation: One mark for the total ⁷C₄ = 35, one for the 4 teams with only one girl, and one for 31. Adding the cases with 2, 3 and 4 girls directly is also valid if all three are counted.

**A399.** The general term is ⁸Cᵣ x⁸⁻ʳ (2/x)ʳ = ⁸Cᵣ 2ʳ x⁸⁻²ʳ [1]. 8 − 2r = 6 gives r = 1, and the coefficient is 8 × 2 = 16 [1].
<!-- id: vce-spec12-cb-17 -->

Explanation: First mark: the general term with power 8 − 2r. Second mark: r = 1, giving a coefficient of 16. Forgetting the factor 2ʳ gives 8.

**A400.** Any two of the 10 vertices form a line segment: ¹⁰C₂ = 45 [1]. Subtract the 10 sides: 45 − 10 = 35 diagonals [1].
<!-- id: vce-spec12-cb-18 -->

Explanation: First mark: ¹⁰C₂ = 45 segments. Second mark: subtract the 10 sides to get 35. Forgetting to subtract the sides is the most common error.

**A401.** 1.02⁴ = (1 + 0.02)⁴ = 1 + 4(0.02) + 6(0.02)² + 4(0.02)³ + (0.02)⁴ [1]. = 1 + 0.08 + 0.0024 + 0.000032 + 0.00000016 [1]. = 1.08243216 ≈ 1.0824 [1].
<!-- id: vce-spec12-cb-19 -->

Explanation: One mark for the expansion with powers of 0.02, one for each term's value, and one for 1.0824. Stopping after two terms gives 1.08, which isn't accurate to four places.

**A402.** A. 8
<!-- id: vce-spec12-cb-20 -->

Explanation: Equality of binomial coefficients with the same top and different bottoms occurs when the bottoms sum to the top, so 3 + 5 = 8, and indeed ⁸C₃ = 56 = ⁸C₅. The tempting answer 7 gives ⁷C₃ = 35 but ⁷C₅ = 21, so the two are not equal.

**A403.** A. 210
<!-- id: vce-spec12-cb-21 -->

Explanation: Only the set of questions matters, so the number of choices is ¹⁰C₆ = ¹⁰C₄ = 210. The tempting answer 151200 is ¹⁰P₆, which also counts the order in which the questions are chosen, but the order does not matter.

**A404.** D. 36
<!-- id: vce-spec12-cb-22 -->

Explanation: Without restriction there are ⁸C₅ = 56 teams. Teams containing both particular people need 3 more members from the other 6, giving ⁶C₃ = 20, so the number allowed is 56 − 20 = 36. The tempting answer 20 is the number of teams that are forbidden, not the number allowed.

**A405.** B. 240
<!-- id: vce-spec12-cb-23 -->

Explanation: The x⁴ term is ⁵C₄ (2x)⁴ (3) = 5 × 16 × 3 x⁴ = 240x⁴, so the coefficient is 240. The tempting answer 48 comes from 16 × 3, which forgets the binomial coefficient ⁵C₄ = 5.

**A406.** The general term is ⁵Cᵣ 3^(5 − r) (−2x)ʳ. [1] For the x² term take r = 2: ⁵C₂ × 3³ × (−2)² = 10 × 27 × 4 = 1080, so the coefficient is 1080. [1]
<!-- id: vce-spec12-cb-24 -->

Explanation: One mark for the general term with the correct powers of 3 and −2x, and one for substituting r = 2 and evaluating 10 × 27 × 4.

**A407.** The general term is ⁶Cᵣ (2x)^(6 − r) (−1/x²)ʳ = ⁶Cᵣ 2^(6 − r) (−1)ᵣ x^(6 − 3r). [1] This is independent of x when 6 − 3r = 0, so r = 2. [1] The term is then ⁶C₂ × 2⁴ × (−1)² = 15 × 16 = 240. [1]
<!-- id: vce-spec12-cb-25 -->

Explanation: Marks for the general term with exponent 6 − 3r, for solving 6 − 3r = 0 to get r = 2, and for evaluating the coefficient 240.

**A408.** The coefficients are 4·ⁿC₂ (for x²) and 8·ⁿC₃ (for x³) [1]. So 8·ⁿC₃ = 4 × 4·ⁿC₂, i.e. ⁿC₃ = 2·ⁿC₂ [1]. Then n(n − 1)(n − 2)/6 = n(n − 1), so (n − 2)/3 = 2 (n(n − 1) ≠ 0) and n = 8 [1]. The coefficient of x² is 4 × ⁸C₂ = 4 × 28 = 112 [1].
<!-- id: vce-spec12-cb-c1 -->

Explanation: One mark for the coefficients 4·ⁿC₂ and 8·ⁿC₃, one for the equation ⁿC₃ = 2·ⁿC₂, one for n = 8, and one for 112. Leaving out the powers of 2 in the coefficients leads to the wrong n.

#### Pigeonhole principle and inclusion–exclusion

**A409.** B. 13
<!-- id: vce-spec12-pi-1 -->

Explanation: There are 12 months (pigeonholes), so 12 people could all differ; 13 people force a repeat.

**A410.** D. 8
<!-- id: vce-spec12-pi-2 -->

Explanation: By the generalised pigeonhole principle, at least ⌈50/7⌉ = 8 share a day. 7 is only the integer part of 50/7.

**A411.** A. 4
<!-- id: vce-spec12-pi-3 -->

Explanation: With 3 colours, 3 socks could all differ; the 4th must match one of them.

**A412.** C. 9
<!-- id: vce-spec12-pi-4 -->

Explanation: Worst case, 2 of each colour (8 socks) with no triple, so the 9th sock guarantees three of one colour. 8 is the worst case itself.

**A413.** C. Two of the points are within √2 cm of each other
<!-- id: vce-spec12-pi-5 -->

Explanation: Split the square into four 1 cm by 1 cm squares; two points lie in the same small square, and the longest distance there is the diagonal √2. Nothing forces them to be within 1 cm.

**A414.** A. 29
<!-- id: vce-spec12-pi-6 -->

Explanation: |A ∪ B| = 20 + 15 − 6 = 29. 35 forgets to subtract the overlap.

**A415.** D. 33
<!-- id: vce-spec12-pi-7 -->

Explanation: ⌊100/4⌋ = 25, ⌊100/6⌋ = 16 and both means divisible by 12: ⌊100/12⌋ = 8. So 25 + 16 − 8 = 33. 41 forgets the overlap.

**A416.** B. 16
<!-- id: vce-spec12-pi-8 -->

Explanation: Divisible by at least one: 30 + 20 + 12 − 10 − 6 − 4 + 2 = 44, so 60 − 44 = 16 are divisible by none. 44 is the count that are divisible by at least one.

**A417.** D. 5
<!-- id: vce-spec12-pi-9 -->

Explanation: French or Spanish: 25 + 18 − 8 = 35, so 40 − 35 = 5 study neither.

**A418.** B. 22
<!-- id: vce-spec12-pi-10 -->

Explanation: 10 + 12 + 8 − 4 − 3 − 2 + 1 = 22. 21 forgets to add back the triple intersection.

**A419.** A. 8
<!-- id: vce-spec12-pi-11 -->

Explanation: There are 7 possible remainders mod 7, so 8 integers force two with the same remainder, and their difference is divisible by 7. 7 integers could have all different remainders.

**A420.** C. 6
<!-- id: vce-spec12-pi-12 -->

Explanation: The pairs (1, 10), (2, 9), (3, 8), (4, 7), (5, 6) are 5 pigeonholes; 6 numbers force two from the same pair. Choosing 5 (one from each pair) avoids a sum of 11.

**A421.** ⌊200/3⌋ = 66 and ⌊200/7⌋ = 28 [1]. Divisible by both means by 21: ⌊200/21⌋ = 9 [1]. So 66 + 28 − 9 = 85 [1].
<!-- id: vce-spec12-pi-13 -->

Explanation: One mark for 66 and 28, one for subtracting the 9 multiples of 21, and one for 85. Adding 66 and 28 without subtracting double-counts the multiples of 21.

**A422.** Singles: ⌊1000/6⌋ = 166, ⌊1000/10⌋ = 100, ⌊1000/15⌋ = 66 [1]. Each pair has lowest common multiple 30, so each pairwise count is ⌊1000/30⌋ = 33 [1]. All three also have lowest common multiple 30, giving 33 [1]. Total: 166 + 100 + 66 − 3 × 33 + 33 = 266 [1].
<!-- id: vce-spec12-pi-14 -->

Explanation: One mark for the single counts, one for each pair having LCM 30 (33 each), one for the triple count of 33, and one for 266. Using products (60, 90, 150) instead of LCMs is the common error.

**A423.** There are only four possible remainders on division by 4 (0, 1, 2, 3) [1]. Five integers must include two with the same remainder (pigeonhole), and their difference is then a multiple of 4 [1].
<!-- id: vce-spec12-pi-15 -->

Explanation: First mark: four possible remainders mod 4 act as pigeonholes. Second mark: two of the five share a remainder, so their difference is divisible by 4. Checking examples isn't a proof.

**A424.** There are 12 months, and ⌈30/12⌉ = 3 [1]. If at most 2 people had a birthday in each month, there would be at most 24 people, contradicting 30 [1].
<!-- id: vce-spec12-pi-16 -->

Explanation: First mark: 12 months as pigeonholes, with ⌈30/12⌉ = 3. Second mark: at most 2 per month allows only 24 people. Saying 30/12 = 2.5 without rounding up misses the logic.

**A425.** |T ∪ C ∪ J| = 35 + 28 + 20 − 12 − 9 − 7 + 3 [1]. = 58 [1]. So 60 − 58 = 2 people like none [1].
<!-- id: vce-spec12-pi-17 -->

Explanation: One mark for the inclusion–exclusion expression, one for 58, and one for 2 liking none. Forgetting to add back the 3 who like all three gives 55 and 5.

**A426.** Join the midpoints of the sides to split the triangle into four equilateral triangles of side 1 cm [1]. With 5 points and 4 small triangles, two points lie in the same small triangle (pigeonhole) [1]. The greatest distance between two points in a triangle of side 1 cm is 1 cm [1].
<!-- id: vce-spec12-pi-18 -->

Explanation: One mark for dividing into four triangles of side 1 cm, one for applying pigeonhole, and one for the maximum distance within a small triangle being 1 cm. Dividing into regions with larger diameters breaks the argument.

**A427.** (a) Three colours, so 4 socks guarantee a pair [1]. (b) The worst case is taking all 6 white and 4 grey first, 10 socks, so 12 socks are needed to guarantee two black [1].
<!-- id: vce-spec12-pi-19 -->

Explanation: One mark per part: 4 socks for a pair, and 12 for two black. Answering 3 for part (a) ignores that three socks could all be different colours.

**A428.** C. 3
<!-- id: vce-spec12-pi-20 -->

Explanation: Dividing 25 by 12 gives 2 with remainder 1, so by the pigeonhole principle some star sign is shared by at least 3 people. The tempting answer 2 is the average number rounding down, but the principle requires rounding up when there is a remainder.

**A429.** A. 6
<!-- id: vce-spec12-pi-21 -->

Explanation: The number who play at least one sport is 20 + 18 − 9 = 29, so 35 − 29 = 6 play neither. The tempting answer 9 is the number who play both sports, not the number who play neither.

**A430.** C. 8
<!-- id: vce-spec12-pi-22 -->

Explanation: It is possible to select all 6 Year 12 members first, so 7 selections still might include only one Year 11 member; the 8th selection must be the second Year 11 member. The tempting answer 7 forgets that one Year 11 member can hide among six Year 12 members.

**A431.** B. 7
<!-- id: vce-spec12-pi-23 -->

Explanation: The worst case without three of a colour is two of each colour, which is 6 marbles; the next marble must make a set of three, so 7 marbles are needed. The tempting answer 6 is exactly the largest draw that can still avoid three of a kind.

**A432.** B. 27
<!-- id: vce-spec12-pi-24 -->

Explanation: Inclusion–exclusion gives |A ∪ B ∪ C| = 15 + 12 + 10 − 5 − 4 − 3 + 2 = 27. The tempting answer 25 subtracts the pairwise intersections but forgets to add back the triple intersection. Those 2 elements are counted three times and then subtracted three times, so they must be added once.

**A433.** Group the set into the four pairs {1, 8}, {2, 7}, {3, 6} and {4, 5}, each of which sums to 9. [1] By the pigeonhole principle, choosing 5 numbers from only 4 pairs forces at least two chosen numbers to come from the same pair, and that pair adds to 9. [1]
<!-- id: vce-spec12-pi-25 -->

Explanation: One mark for identifying the four pairs that sum to 9, and one for applying the pigeonhole principle to conclude that two chosen numbers share a pair.

**A434.** Write each chosen number as 2ᵏ × m with m odd [1]. The odd numbers from 1 to 19 are 1, 3, …, 19, so there are only 10 possible values of m [1]. With 11 numbers, two have the same m (pigeonhole), say 2ᵃm and 2ᵇm [1]. If a < b, then 2ᵃm divides 2ᵇm, otherwise the reverse, so one divides the other [1].
<!-- id: vce-spec12-pi-c1 -->

Explanation: One mark for writing each number as 2ᵏm with m odd, one for the 10 possible odd parts, one for applying pigeonhole, and one for concluding one divides the other. Pairing numbers arbitrarily without the odd-part idea won't work.

### Matrices and transformations

#### Matrix arithmetic and inverses

**A435.** A. 2×2
<!-- id: vce-spec12-ma-1 -->

Explanation: AB takes its rows from A and its columns from B, so it is 2×2. BA would be 3×3, which is the tempting wrong choice.

**A436.** B. [4 −1; −1 14]
<!-- id: vce-spec12-ma-2 -->

Explanation: 2B = [2 0; −4 10], so A + 2B = [4 −1; −1 14]. The first option is A + B, forgetting to double B.

**A437.** C. [17; 39]
<!-- id: vce-spec12-ma-3 -->

Explanation: Row 1: 1×5 + 2×6 = 17; row 2: 3×5 + 4×6 = 39. [23; 34] comes from multiplying by the transpose of the matrix.

**A438.** D. [2 −1; −5/2 3/2]
<!-- id: vce-spec12-ma-4 -->

Explanation: det A = 12 − 10 = 2, and A⁻¹ = (1/2)[4 −2; −5 3] = [2 −1; −5/2 3/2]. The third option forgets to divide by the determinant.

**A439.** A. 4
<!-- id: vce-spec12-ma-5 -->

Explanation: A matrix is singular when its determinant is 0: 3k − 12 = 0, so k = 4. The value 12 is the product 6 × 2, not the solution of 3k − 12 = 0.

**A440.** B. AB
<!-- id: vce-spec12-ma-6 -->

Explanation: A product is defined only when the columns of the left matrix equal the rows of the right matrix. A has 3 columns and B has 3 rows, so AB (2×1) is defined; the others all have mismatched inner dimensions.

**A441.** C. (2, 1)
<!-- id: vce-spec12-ma-7 -->

Explanation: det = 9 − 8 = 1, so the inverse is [3 −2; −4 3]. Then x = 24 − 22 = 2 and y = −32 + 33 = 1.

**A442.** D. [7 2; 3 1]
<!-- id: vce-spec12-ma-8 -->

Explanation: Row 1 of A times the columns of B gives 1 + 6 = 7 and 2; row 2 gives 3 and 1. The first option is BA, which shows AB ≠ BA.

**A443.** A. BA⁻¹
<!-- id: vce-spec12-ma-9 -->

Explanation: Multiply both sides on the right by A⁻¹: X = BA⁻¹. Multiplying on the left would give A⁻¹B, which is wrong because matrix multiplication is not commutative.

**A444.** B. [2 0; 0 2]
<!-- id: vce-spec12-ma-10 -->

Explanation: A² = [7 10; 15 22] and 5A = [5 10; 15 20], so A² − 5A = [2 0; 0 2]. Option 3 only subtracts entries on the leading diagonal incorrectly.

**A445.** C. 36
<!-- id: vce-spec12-ma-11 -->

Explanation: Multiplying a 2×2 matrix by 3 multiplies every entry by 3, so the determinant is multiplied by 3² = 9: 9 × 4 = 36. The value 12 wrongly multiplies by 3 only.

**A446.** D. [4 9; −1 0]
<!-- id: vce-spec12-ma-12 -->

Explanation: Row 1: 1×2 + 0 + 2×1 = 4 and 1×1 + 0 + 2×4 = 9. Row 2: −2 + 0 + 1 = −1 and −1 − 3 + 4 = 0. The second option is the transpose.

**A447.** det A = 4 × 1 − 3 × 1 = 1 [1]. A⁻¹ = (1/1)[1 −3; −1 4] = [1 −3; −1 4] [1].
<!-- id: vce-spec12-ma-13 -->

Explanation: First mark: det A = 1. Second mark: swap the diagonal and negate the off-diagonal. Negating the diagonal entries instead is the classic error.

**A448.** Write [5 2; 3 1][x; y] = [1; 0] [1]. det = 5 − 6 = −1, so the inverse is −1[1 −2; −3 5] = [−1 2; 3 −5] [1]. Then [x; y] = [−1 2; 3 −5][1; 0] = [−1; 3], so x = −1 and y = 3 [1].
<!-- id: vce-spec12-ma-14 -->

Explanation: One mark for the matrix equation, one for the inverse with det = −1, and one for x = −1, y = 3. Forgetting the negative determinant flips both signs.

**A449.** The matrix has no inverse when its determinant is zero: k² − 16 = 0 [1]. So k = 4 or k = −4 [1].
<!-- id: vce-spec12-ma-15 -->

Explanation: First mark: set the determinant k² − 16 to zero. Second mark: k = ±4. Giving only k = 4 loses the second mark.

**A450.** AB = [2×1 + 1×2, 2×(−1) + 0; 0 + 3×2, 0] = [4 −2; 6 0] [1]. BA = [1×2 + 0, 1×1 − 1×3; 2×2, 2×1] = [2 −2; 4 2] [1]. The matrices differ (for example the (1, 1) entries are 4 and 2), so AB ≠ BA [1].
<!-- id: vce-spec12-ma-16 -->

Explanation: One mark for AB, one for BA, and one for pointing to a differing entry. Computing BA as the transpose of AB is a common shortcut error.

**A451.** X = BA⁻¹, since X multiplies A on the left of A, so we multiply on the right by A⁻¹ [1]. det A = 3 − 2 = 1, so A⁻¹ = [3 −2; −1 1] [1]. X = [3 4][3 −2; −1 1] = [9 − 4, −6 + 4] = [5 −2] [1].
<!-- id: vce-spec12-ma-17 -->

Explanation: One mark for recognising X = BA⁻¹ (right multiplication), one for A⁻¹, and one for X = [5 −2]. Writing X = A⁻¹B fails because the dimensions don't match.

**A452.** There is no unique solution when det [2 k; 1 3] = 0: 6 − k = 0 [1], so k = 6 [1]. Then the equations are 2x + 6y = 5 and x + 3y = 4 [1]. Doubling the second gives 2x + 6y = 8, which contradicts 2x + 6y = 5, so there are no solutions [1].
<!-- id: vce-spec12-ma-18 -->

Explanation: Two marks for det = 6 − k = 0, giving k = 6. Two for showing the equations become inconsistent, so there are no solutions. Saying 'infinitely many' without checking the constants is the usual error.

**A453.** [2 1; 1 3][c; m] = [9.5; 11.5] [1]. det = 6 − 1 = 5, so the inverse is (1/5)[3 −1; −1 2] [1]. c = (28.5 − 11.5)/5 = 3.40 and m = (−9.5 + 23)/5 = 2.70, so a coffee costs $3.40 and a muffin costs $2.70 [1].
<!-- id: vce-spec12-ma-19 -->

Explanation: One mark for the matrix equation, one for the inverse with det = 5, and one for the prices 3.40 and 2.70 in the original units. Mixing up which unknown is in which row swaps the prices.

**A454.** B. 26
<!-- id: vce-spec12-ma-20 -->

Explanation: The determinant is 5 × 4 − (−2) × 3 = 20 + 6 = 26. The tempting answer 14 comes from computing 20 − 6, which misses the negative sign on the entry −2.

**A455.** C. 4
<!-- id: vce-spec12-ma-21 -->

Explanation: A matrix is singular when its determinant is zero: 2 × 6 − 3k = 0 gives k = 4. The tempting answer −4 gives determinant 12 + 12 = 24, which is not zero.

**A456.** D. 9
<!-- id: vce-spec12-ma-22 -->

Explanation: For square matrices det(A²) = (det A)² = (−3)² = 9, which is positive. The tempting answer −9 keeps the negative sign, but squaring a negative number gives a positive result.

**A457.** D. [2 −3; −3 4]
<!-- id: vce-spec12-ma-23 -->

Explanation: Subtract corresponding entries: 2 − 0 = 2, 1 − 4 = −3, −1 − 2 = −3 and 3 − (−1) = 4, giving [2 −3; −3 4]. The tempting option [2 5; 1 2] comes from adding B instead of subtracting it.

**A458.** A² = [2 3; 1 2][2 3; 1 2] = [7 12; 4 7]. [1] Then A² − 4A + I = [7 12; 4 7] − [8 12; 4 8] + [1 0; 0 1] = [0 0; 0 0], so A² − 4A + I = 0. [1] Rearranging gives A(4I − A) = I. [1] Hence A⁻¹ = 4I − A = [4 0; 0 4] − [2 3; 1 2] = [2 −3; −1 2]. [1]
<!-- id: vce-spec12-ma-24 -->

Explanation: Marks for computing A², for verifying the identity, for rearranging to A(4I − A) = I, and for writing down A⁻¹.

**A459.** Write [4 3; 2 5][x; y] = [10; 12]. The determinant is 20 − 6 = 14, so the inverse is (1/14)[5 −3; −2 4]. [1] Then [x; y] = (1/14)[5 −3; −2 4][10; 12] = (1/14)[50 − 36; −20 + 48] = (1/14)[14; 28]. [1] Hence x = 1 and y = 2, which check in both equations. [1]
<!-- id: vce-spec12-ma-25 -->

Explanation: Marks for setting up the matrix equation and finding the inverse, for multiplying to get [14; 28], and for the solution x = 1, y = 2.

**A460.** A² = [4 − 3, −2 + 1; 6 − 3, −3 + 1] = [1 −1; 3 −2], and A − I = [1 −1; 3 −2], so A² = A − I [1]. Then A³ = A·A² = A(A − I) = A² − A = (A − I) − A = −I [1]. So A × (−A²) = −A³ = I, giving A⁻¹ = −A² = I − A [1]. Hence A⁻¹ = [−1 1; −3 2] [1].
<!-- id: vce-spec12-ma-c1 -->

Explanation: One mark each: compute A² and compare with A − I, derive A³ = −I, find A⁻¹ = −A² = I − A, and give [−1 1; −3 2]. Computing A⁻¹ by the 2×2 formula alone ignores the 'hence' and may lose marks.

#### Linear transformations of the plane

**A461.** A. [1 0; 0 3]
<!-- id: vce-spec12-lt-1 -->

Explanation: A dilation from the x-axis keeps x unchanged and multiplies y by 3: (x, y) → (x, 3y), matrix [1 0; 0 3]. The second option is the dilation from the y-axis.

**A462.** B. (−5, 2)
<!-- id: vce-spec12-lt-2 -->

Explanation: Reflection in y = x swaps the coordinates: (x, y) → (y, x), giving (−5, 2). The option (−2, 5) is a rotation by 180° composed with a swap error.

**A463.** C. (−1, 3)
<!-- id: vce-spec12-lt-3 -->

Explanation: The matrix [0 −1; 1 0] maps (x, y) to (−y, x), so (3, 1) → (−1, 3). The option (1, −3) is the clockwise rotation.

**A464.** D. [0 −1; −1 0]
<!-- id: vce-spec12-lt-4 -->

Explanation: The second transformation is written on the left: FR = [1 0; 0 −1][0 −1; 1 0] = [0 −1; −1 0]. The first option is RF, the wrong order.

**A465.** A. 50
<!-- id: vce-spec12-lt-5 -->

Explanation: det = 12 − 2 = 10, so the area is multiplied by 10: 5 × 10 = 50. The value 10 is the determinant, not the new area.

**A466.** B. y = 2x²
<!-- id: vce-spec12-lt-6 -->

Explanation: (x, y) → (x, 2y), so x′ = x and y′ = 2y. Then y′/2 = x′², i.e. y = 2x². The option y = x²/4 would come from a dilation from the y-axis.

**A467.** C. (4, −2)
<!-- id: vce-spec12-lt-7 -->

Explanation: Translation gives (4, 2); reflection in the x-axis then gives (4, −2). The option (4, −6) reflects first, which is the wrong order.

**A468.** D. [1/4 0; 0 1]
<!-- id: vce-spec12-lt-8 -->

Explanation: T has matrix [4 0; 0 1], so its inverse is [1/4 0; 0 1]. The second option shrinks y rather than x.

**A469.** A. [1/2 −√3/2; √3/2 1/2]
<!-- id: vce-spec12-lt-9 -->

Explanation: The rotation matrix is [cos θ −sin θ; sin θ cos θ] with θ = 60°. The second option is the clockwise rotation; the third is the 30° rotation.

**A470.** B. y = −3x − 2
<!-- id: vce-spec12-lt-10 -->

Explanation: (x, y) → (−x, y), so y′ = 3(−x′) − 2 = −3x′ − 2. The first option is the reflection in the x-axis.

**A471.** C. [2 −1; 3 4]
<!-- id: vce-spec12-lt-11 -->

Explanation: The columns of the matrix are the images of (1, 0) and (0, 1), giving [2 −1; 3 4]. The first option has these images written as rows.

**A472.** D. y = ½x
<!-- id: vce-spec12-lt-12 -->

Explanation: (x, y) → (2x + 4y, x + 2y), and the second coordinate is always half the first, so the image lies on y = ½x. The option y = 2x reverses the ratio.

**A473.** Dilation D = [2 0; 0 1] and rotation R = [0 −1; 1 0] [1]. The combined matrix is RD = [0 −1; 1 0][2 0; 0 1] = [0 −1; 2 0] [1].
<!-- id: vce-spec12-lt-13 -->

Explanation: First mark: correct D and R. Second mark: the product RD (rotation applied second goes on the left). Multiplying DR applies the transformations in the wrong order.

**A474.** The transformation is (x, y) → (2x, 3y), so x′ = 2x and y′ = 3y [1]. Hence x = x′/2 and y = y′/3 [1]. Substituting gives x′²/4 + y′²/9 = 1, an ellipse [1].
<!-- id: vce-spec12-lt-14 -->

Explanation: One mark for the mapping x′ = 2x, y′ = 3y, one for making x and y the subject, and one for x²/4 + y²/9 = 1. Substituting x′ = 2x directly gives x²·4, the inverse of the right result.

**A475.** Images: (0, 0) → (0, 0), (1, 0) → (2, −1), (0, 2) → (2, 6) [1]. det M = 6 + 1 = 7 [1]. The original area is 1, so the image area is 7 × 1 = 7 square units [1].
<!-- id: vce-spec12-lt-15 -->

Explanation: One mark for the three images, one for det M = 7, and one for the image area 7. Using the determinant without the absolute value is fine here, but forgetting to multiply by the original area of 1 is not.

**A476.** det M = 6 − 5 = 1, so M⁻¹ = [2 −1; −5 3] [1]. The required point is M⁻¹[4; 7] [1] = [8 − 7; −20 + 21] = [1; 1], so the point is (1, 1) [1].
<!-- id: vce-spec12-lt-16 -->

Explanation: One mark for M⁻¹, one for applying it to (4, 7), and one for (1, 1). Applying M instead of M⁻¹ finds the image of (4, 7), not its pre-image.

**A477.** Translation gives (4 − 1, −3 + 5) = (3, 2) [1]. Reflection in y = x swaps coordinates, giving (2, 3) [1].
<!-- id: vce-spec12-lt-17 -->

Explanation: First mark: translating to (3, 2). Second mark: reflecting in y = x to (2, 3). Reflecting first, then translating, gives a different point.

**A478.** The rotation sends (x, y) to (−y, x) and the dilation then gives (x′, y′) = (−y, 3x) [1]. So x = y′/3 and y = −x′ [1]. Substitute into y = x²: −x′ = (y′/3)² [1]. The image is x = −y²/9 [1].
<!-- id: vce-spec12-lt-18 -->

Explanation: One mark for the combined mapping (x′, y′) = (−y, 3x), one for expressing x and y in terms of x′ and y′, one for substituting, and one for x = −y²/9. Rotating clockwise instead gives the wrong sign.

**A479.** det = k² − 2 [1]. The area scales by |det|, so |k² − 2| = 5 [1]. k² − 2 = −5 has no real solution, so k² = 7 and k = √7 [1].
<!-- id: vce-spec12-lt-19 -->

Explanation: One mark for det = k² − 2, one for |det| = 5 from the area ratio, and one for rejecting the negative case to get k = √7. Setting det = 20 ignores the original area of 4.

**A480.** A. [2 4; 3 6]
<!-- id: vce-spec12-lt-20 -->

Explanation: A matrix has no inverse when its determinant is zero. For [2 4; 3 6] the determinant is 12 − 12 = 0, and the second row is 1.5 times the first, so the columns are dependent. The other three matrices all have non-zero determinants (−2, −1 and 1 respectively).

**A481.** C. Reflection in the x-axis
<!-- id: vce-spec12-lt-21 -->

Explanation: The matrix keeps x and sends y to −y, which is reflection in the x-axis: (x, y) maps to (x, −y). The tempting option of rotation by 180° would be [−1 0; 0 −1], which changes the sign of both coordinates.

**A482.** B. (−5, −2)
<!-- id: vce-spec12-lt-22 -->

Explanation: Reflection in the y-axis keeps the y-coordinate and changes the sign of the x-coordinate, so (5, −2) maps to (−5, −2). The tempting choice (5, 2) changes the sign of y instead, which is reflection in the x-axis.

**A483.** A. [0 1; −1 0]
<!-- id: vce-spec12-lt-23 -->

Explanation: A 90° clockwise rotation maps (1, 0) to (0, −1) and (0, 1) to (1, 0), so the columns give the matrix [0 1; −1 0]. The tempting option [0 −1; 1 0] is the 90° anticlockwise rotation, where (1, 0) is sent to (0, 1).

**A484.** Reflection in y = x has matrix F = [0 1; 1 0], and rotation 90° anticlockwise has matrix R = [0 −1; 1 0]. [1] The composite applies F first and then R, so its matrix is RF = [0 −1; 1 0][0 1; 1 0] = [−1 0; 0 1]. [1] This matrix sends (x, y) to (−x, y), so the composite is a reflection in the y-axis. [1]
<!-- id: vce-spec12-lt-24 -->

Explanation: Marks for the two individual matrices, for multiplying in the correct order RF, and for interpreting [−1 0; 0 1] as reflection in the y-axis.

**A485.** The determinant is 3 × 4 − 1 × (−2) = 14, so the area is multiplied by 14 and the image has area 140 square units. [1] The image of the point is M[1; −2] = [3 × 1 + 1 × (−2); −2 × 1 + 4 × (−2)] = [1; −10]. [1] Since the determinant is positive, orientation is preserved, so the area is 140 square units with no sign change needed. [1]
<!-- id: vce-spec12-lt-25 -->

Explanation: Marks for the determinant and area scale factor, for correctly multiplying the position vector, and for interpreting the determinant as the area scale factor.

**A486.** R(φ)R(θ) = [cos φ −sin φ; sin φ cos φ][cos θ −sin θ; sin θ cos θ] [1]. The top row is [cos φ cos θ − sin φ sin θ, −cos φ sin θ − sin φ cos θ] = [cos(θ + φ), −sin(θ + φ)] [1]. The bottom row is [sin φ cos θ + cos φ sin θ, −sin φ sin θ + cos φ cos θ] = [sin(θ + φ), cos(θ + φ)] [1]. So R(φ)R(θ) = R(θ + φ): a rotation by θ followed by a rotation by φ is a single rotation by θ + φ [1].
<!-- id: vce-spec12-lt-c1 -->

Explanation: One mark for setting up the product, one for each row simplified with compound angle formulas, and one for the geometric meaning. Multiplying in the wrong order still works here, but the working must show the identities used.

### Trigonometry

#### Sine and cosine rules

**A487.** A. 7√2
<!-- id: vce-spec12-sc-1 -->

Explanation: By the sine rule, b = 7 sin 45° / sin 30° = 7(√2/2)/(1/2) = 7√2. The option 7√2/2 omits the division by sin 30°.

**A488.** B. 7
<!-- id: vce-spec12-sc-2 -->

Explanation: BC² = 25 + 64 − 2(5)(8)cos 60° = 89 − 40 = 49, so BC = 7. The option √89 forgets the cosine term and √129 has the sign wrong.

**A489.** C. 120°
<!-- id: vce-spec12-sc-3 -->

Explanation: cos A = (25 + 9 − 49)/(2 × 5 × 3) = −15/30 = −1/2, so A = 120°. The option 60° ignores the negative sign.

**A490.** D. 10 cm²
<!-- id: vce-spec12-sc-4 -->

Explanation: Area = ½ × 8 × 5 × sin 30° = 20 × ½ = 10 cm². The option 20 cm² forgets the factor ½ in the sine of the angle.

**A491.** A. No triangle
<!-- id: vce-spec12-sc-5 -->

Explanation: sin B = 10 sin 30° / 4 = 5/4 > 1, which is impossible, so no triangle exists. The side a is shorter than the height b sin A = 5.

**A492.** B. 250°
<!-- id: vce-spec12-sc-6 -->

Explanation: The back bearing differs by 180°: 070° + 180° = 250°. The option 110° wrongly uses 180° − 70°.

**A493.** C. 2
<!-- id: vce-spec12-sc-7 -->

Explanation: b sin A = 9 sin 40° ≈ 5.8, and 5.8 < 7 < 9, so angle B can be acute or obtuse and both triangles exist. One triangle only would require a ≥ b.

**A494.** D. √3
<!-- id: vce-spec12-sc-8 -->

Explanation: b = √2 sin 60° / sin 45° = √2 (√3/2)/(√2/2) = √3. The option √6 forgets to divide by sin 45°.

**A495.** A. 30°
<!-- id: vce-spec12-sc-9 -->

Explanation: sin B = 4√2 sin 45° / 8 = 4/8 = 1/2. Since b < a, angle B must be smaller than A, so B = 30° and the 150° option is impossible.

**A496.** B. −1/5
<!-- id: vce-spec12-sc-10 -->

Explanation: The largest angle is opposite 7: cos = (16 + 25 − 49)/(2 × 4 × 5) = −8/40 = −1/5. The option 1/5 has the wrong sign and −2/5 forgets the factor 2 in the denominator.

**A497.** C. 12 sin 40° / sin 75°
<!-- id: vce-spec12-sc-11 -->

Explanation: Angle C = 75°, and BC is opposite A while AB is opposite C, so BC = 12 sin 40° / sin 75°. The option with sin 65° pairs AB with the wrong angle.

**A498.** D. 60° or 120°
<!-- id: vce-spec12-sc-12 -->

Explanation: ½ × 6 × 8 × sin C = 12√3 gives sin C = √3/2, so C = 60° or 120°. Both angles have the same sine, so both are possible.

**A499.** BC² = 9² + 6² − 2(9)(6)cos 120° = 117 − 108(−½) [1] = 171, so BC = √171 = 3√19 cm [1].
<!-- id: vce-spec12-sc-13 -->

Explanation: First mark: cosine rule with cos 120° = −½, giving 171. Second mark: BC = 3√19 cm. Using cos 120° = +½ gives 63 and is the usual error.

**A500.** sin B = 5√3 sin 30° / 5 = √3/2 [1]. So B = 60° or B = 120° [1]. If B = 60° then C = 90° and c = 5 sin 90° / sin 30° = 10 [1]. If B = 120° then C = 30° and c = 5 sin 30° / sin 30° = 5 [1].
<!-- id: vce-spec12-sc-14 -->

Explanation: One mark for sin B = √3/2, one for both B = 60° and B = 120°, and one each for c = 10 and c = 5. Giving only the acute case misses the ambiguous case.

**A501.** The bearing of P from Q is 210°, so angle PQR = 210° − 150° = 60° [1]. PR² = 15² + 8² − 2(15)(8)cos 60° = 225 + 64 − 120 [1] = 169, so PR = 13 km [1].
<!-- id: vce-spec12-sc-15 -->

Explanation: One mark for finding angle PQR = 60° from the bearings, one for the cosine rule substitution, and one for PR = 13 km. Using 120° for the angle gives PR = √409.

**A502.** Let the height be h. The horizontal distance from A is h/tan 30° = h√3, and from B it is h/tan 45° = h [1]. Then h√3 − h = 20 [1]. h = 20/(√3 − 1) = 10(√3 + 1) m (≈ 27.3 m) [1].
<!-- id: vce-spec12-sc-16 -->

Explanation: One mark for expressing both horizontal distances in terms of h, one for h√3 − h = 20, and one for h = 10(√3 + 1) m. Giving only the decimal loses the 'exact' requirement.

**A503.** ½ × 10 × 14 × sin θ = 35, so 70 sin θ = 35 [1]. sin θ = ½, and since θ is acute, θ = 30° [1].
<!-- id: vce-spec12-sc-17 -->

Explanation: First mark: set ½ × 10 × 14 × sin θ = 35. Second mark: θ = 30° as the acute solution. Giving 150° ignores the condition that the angle is acute.

**A504.** The largest angle C is opposite 15: cos C = (13² + 14² − 15²)/(2 × 13 × 14) = 140/364 [1] = 5/13 [1]. Then sin C = √(1 − 25/169) = 12/13 [1]. Area = ½ × 13 × 14 × 12/13 = 84 cm² [1].
<!-- id: vce-spec12-sc-18 -->

Explanation: One mark for the cosine rule set-up, one for cos C = 5/13, one for sin C = 12/13, and one for area 84 cm². Using Heron's formula alone ignores the method the question specifies.

**A505.** Angle at A: 090° − 050° = 40°. Angle at B: bearing of A from B is 270°, so 320° − 270° = 50° [1]. So angle C = 180° − 40° − 50° = 90° [1]. AC = 6 sin 50° ≈ 4.6 km [1].
<!-- id: vce-spec12-sc-19 -->

Explanation: One mark for the angles at A (40°) and B (50°) from the bearings, one for angle C = 90°, and one for AC = 6 sin 50° ≈ 4.6 km. Using cos 50° instead gives BC, not AC.

**A506.** C. 38.2°
<!-- id: vce-spec12-sc-20 -->

Explanation: The cosine rule gives cos θ = (7² + 8² − 5²)/(2 × 7 × 8) = 88/112 = 11/14, so θ ≈ 38.2°. The tempting answer 60.0° is the angle opposite the side of length 7; the smallest side faces the smallest angle.

**A507.** A. 2
<!-- id: vce-spec12-sc-21 -->

Explanation: The height from C is b sin A = 4 × 0.5 = 2. Since this height is less than a = 3, and 3 is less than b = 4, the side a can swing into two positions, giving two triangles. The tempting answer 1 ignores the ambiguous case where a lies between the height and the adjacent side b.

**A508.** A. 2√7
<!-- id: vce-spec12-sc-22 -->

Explanation: By the cosine rule, a² = 6² + 4² − 2 × 6 × 4 × cos 60° = 36 + 16 − 24 = 28, so a = √28 = 2√7. The tempting answer 2√19 comes from adding 24 instead of subtracting it, which would apply if angle A were 120°.

**A509.** Using the cosine rule, the angle θ between the sides of length 50 m and 70 m satisfies cos θ = (50² + 70² − 90²)/(2 × 50 × 70) = (−700)/7000 = −0.1. [1] Hence sin θ = √(1 − 0.01) = √0.99 ≈ 0.9950, since θ is between 0° and 180°. [1] The area is ½ × 50 × 70 × sin θ ≈ 1750 × 0.994987 ≈ 1741 m². [1]
<!-- id: vce-spec12-sc-23 -->

Explanation: Marks for using the cosine rule to find the required angle, for converting cos θ to sin θ using the Pythagorean identity with a positive sine, and for evaluating ½ab sin θ to get 1741 m².

**A510.** The angle BAC between the two bearings is 200° − 120° = 80°. [1] By the cosine rule, BC² = 40² + 30² − 2 × 40 × 30 × cos 80° ≈ 1600 + 900 − 416.76 = 2083.24. [1] Hence BC ≈ √2083.24 ≈ 45.6 km. [1]
<!-- id: vce-spec12-sc-24 -->

Explanation: Marks for finding the included angle 80° from the two bearings, for substituting into the cosine rule, and for evaluating the square root to one decimal place.

**A511.** By the sine rule, sin B = 10 sin 30° / a = 5/a [1]. A real triangle needs sin B ≤ 1 and a two-triangle case needs sin B < 1, so a > 5 [1]. The two possible angles are B and 180° − B with B acute; the second triangle needs 30° + (180° − B) < 180°, i.e. B > 30° [1]. So sin B > ½, giving 5/a > ½ and a < 10. Hence 5 < a < 10 [1].
<!-- id: vce-spec12-sc-c1 -->

Explanation: One mark for sin B = 5/a, one for a > 5 so that sin B < 1, one for needing B > 30° so the obtuse case fits, and one for 5 < a < 10. Including a = 10 is wrong, because then B = 30° and the obtuse option would make the angles sum to 180°.

#### Circular functions and identities

**A512.** A. 11π/6
<!-- id: vce-spec12-ci-1 -->

Explanation: 330 × π/180 = 11π/6. The option 5π/3 is 300°.

**A513.** B. 4π cm
<!-- id: vce-spec12-ci-2 -->

Explanation: Arc length = rθ = 6 × 2π/3 = 4π cm. The value 12π is the sector area ½r²θ.

**A514.** C. 2π cm²
<!-- id: vce-spec12-ci-3 -->

Explanation: Area = ½r²θ = ½ × 16 × π/4 = 2π cm². The option 4π cm² forgets the factor ½.

**A515.** D. −1/2
<!-- id: vce-spec12-ci-4 -->

Explanation: 7π/6 is in the third quadrant, where sine is negative, and its reference angle is π/6, so sin(7π/6) = −1/2.

**A516.** A. 13/12
<!-- id: vce-spec12-ci-5 -->

Explanation: cosec²θ = 1 + cot²θ = 169/144, so cosec θ = 13/12 (positive for acute θ). The option 12/13 is sin θ, the reciprocal.

**A517.** B. 1
<!-- id: vce-spec12-ci-6 -->

Explanation: 1 + cot²θ = cosec²θ, and cosec²θ × sin²θ = 1. The option cos²θ comes from mistakenly using 1 + cot²θ = cot²θ.

**A518.** C. (√6 + √2)/4
<!-- id: vce-spec12-ci-7 -->

Explanation: cos 15° = cos(45° − 30°) = cos 45° cos 30° + sin 45° sin 30° = (√6 + √2)/4. The value (√6 − √2)/4 is sin 15°.

**A519.** D. 240/289
<!-- id: vce-spec12-ci-8 -->

Explanation: cos θ = 15/17 (8, 15, 17 triangle), so sin 2θ = 2 × (8/17) × (15/17) = 240/289. The option 16/17 just doubles sin θ.

**A520.** A. −7/9
<!-- id: vce-spec12-ci-9 -->

Explanation: cos 2θ = 2cos²θ − 1 = 2/9 − 1 = −7/9. The option 2/9 forgets to subtract 1.

**A521.** B. x = π/2, 3π/2
<!-- id: vce-spec12-ci-10 -->

Explanation: sec x = 1/cos x is undefined where cos x = 0, that is x = π/2 and 3π/2. The first option lists the asymptotes of cosec x.

**A522.** C. 1
<!-- id: vce-spec12-ci-11 -->

Explanation: tan(A − B) = (tan A − tan B)/(1 + tan A tan B) = (5/3)/(5/3) = 1. Using 1 − tan A tan B in the denominator gives 5.

**A523.** D. √2/2
<!-- id: vce-spec12-ci-12 -->

Explanation: cos²x − sin²x = cos 2x, so the value is cos(π/4) = √2/2. The option √3/2 would be cos(π/6).

**A524.** 72° = 72π/180 = 2π/5 radians [1]. Arc length = 10 × 2π/5 = 4π cm [1].
<!-- id: vce-spec12-ci-13 -->

Explanation: First mark: convert 72° to 2π/5 radians. Second mark: arc length 4π cm. Using degrees directly in s = rθ gives 720 cm, which is wrong.

**A525.** LHS = [sin²θ + (1 + cos θ)²] / [sin θ(1 + cos θ)] [1]. The numerator is sin²θ + 1 + 2cos θ + cos²θ = 2 + 2cos θ = 2(1 + cos θ) [1]. Cancelling (1 + cos θ) gives 2/sin θ = 2 cosec θ = RHS [1].
<!-- id: vce-spec12-ci-14 -->

Explanation: One mark for a common denominator, one for simplifying the numerator to 2(1 + cos θ) with sin² + cos² = 1, and one for cancelling to 2 cosec θ. Working on both sides at once isn't a valid proof style.

**A526.** tan 15° = (tan 45° − tan 30°)/(1 + tan 45° tan 30°) = (1 − 1/√3)/(1 + 1/√3) [1] = (√3 − 1)/(√3 + 1) [1]. Rationalise: (√3 − 1)²/2 = (4 − 2√3)/2 = 2 − √3 [1].
<!-- id: vce-spec12-ci-15 -->

Explanation: One mark for the compound angle substitution, one for simplifying to (√3 − 1)/(√3 + 1), and one for rationalising to 2 − √3. Using the formula for tan(A + B) gives the wrong sign in the denominator.

**A527.** Use cos 2x = 2cos²x − 1: 2cos²x − cos x − 1 = 0 [1]. Factorise: (2cos x + 1)(cos x − 1) = 0 [1]. cos x = 1 gives x = 0 or 2π [1]. cos x = −½ gives x = 2π/3 or 4π/3 [1].
<!-- id: vce-spec12-ci-16 -->

Explanation: One mark for the double angle substitution, one for factorising, then one each for the solutions from cos x = 1 (0 and 2π) and cos x = −½ (2π/3 and 4π/3). Dividing by cos x loses solutions.

**A528.** The hypotenuse is 13, and in the second quadrant sin θ = 5/13 and cos θ = −12/13 [1]. sin 2θ = 2 sin θ cos θ [1] = 2 × 5/13 × (−12/13) = −120/169 [1].
<!-- id: vce-spec12-ci-17 -->

Explanation: One mark for sin θ = 5/13 and cos θ = −12/13 with correct signs for the second quadrant, one for the double angle formula, and one for −120/169. Taking both values positive gives the wrong sign.

**A529.** Period = 2π/3 [1]. Range: y ≤ −2 or y ≥ 2 [1]. Asymptotes occur where sin 3x = 0, i.e. x = kπ/3, so in the interval the asymptote is x = π/3 [1].
<!-- id: vce-spec12-ci-18 -->

Explanation: One mark each for the period 2π/3, the range y ≤ −2 or y ≥ 2, and the asymptote x = π/3. Giving the range as −2 ≤ y ≤ 2 describes the sine function, not cosec.

**A530.** Perimeter: 2r + rθ = 20, so rθ = 20 − 2r. Area: ½r(rθ) = 16 gives r(20 − 2r)/2 = 16 [1], so r² − 10r + 16 = 0 [1]. r = 2 or r = 8 [1]. If r = 2 then θ = 16/2 = 8 > 2π, which is impossible, so r = 8 cm and θ = 4/8 = 0.5 rad [1].
<!-- id: vce-spec12-ci-19 -->

Explanation: One mark for the area equation in r, one for r² − 10r + 16 = 0, one for r = 2 or 8, and one for rejecting r = 2 because θ would exceed 2π. Keeping both solutions loses the final mark.

**A531.** A. period π, range [−2, 4]
<!-- id: vce-spec12-ci-20 -->

Explanation: The factor 2 inside the cosine halves the period to 2π/2 = π, and since cos(2x) takes all values from −1 to 1, 3 cos(2x) + 1 ranges from −2 to 4. The tempting option with range [−3, 3] ignores the vertical shift of +1.

**A532.** D. −24/7
<!-- id: vce-spec12-ci-21 -->

Explanation: From cos θ = 3/5 and θ acute, sin θ = 4/5 and tan θ = 4/3, so tan 2θ = 2tan θ/(1 − tan²θ) = (8/3)/(1 − 16/9) = (8/3)/(−7/9) = −24/7. The tempting answer 24/7 drops the negative sign that appears because tan²θ = 16/9 exceeds 1.

**A533.** C. 18π
<!-- id: vce-spec12-ci-22 -->

Explanation: The angle is θ = arc/radius = 4π/9, so the area is ½r²θ = ½ × 81 × 4π/9 = 18π. The tempting answer 36π is r × arc, which doubles the correct value because the area formula contains a factor of ½.

**A534.** Using the Pythagorean identity, 1 − cos²θ = sin²θ. [1] Then (1 − cos²θ)/(sin θ cos θ) = sin²θ/(sin θ cos θ) = sin θ/cos θ = tan θ. [1]
<!-- id: vce-spec12-ci-23 -->

Explanation: One mark for replacing 1 − cos²θ by sin²θ, and one for cancelling a factor of sin θ and recognising the quotient as tan θ.

**A535.** Converting, 150° = 5π/6 radians. [1] The arc length is rθ = 12 × 5π/6 = 10π cm. [1] The area is ½r²θ = ½ × 144 × 5π/6 = 60π cm². [1]
<!-- id: vce-spec12-ci-24 -->

Explanation: Marks for converting the angle to radians, for the arc length formula rθ, and for the sector area formula ½r²θ.

**A536.** cos 3θ = cos(2θ + θ) = cos 2θ cos θ − sin 2θ sin θ [1]. Substitute cos 2θ = 2cos²θ − 1 and sin 2θ = 2 sin θ cos θ: = (2cos²θ − 1)cos θ − 2 sin²θ cos θ [1]. Replace sin²θ with 1 − cos²θ: = 2cos³θ − cos θ − 2cos θ(1 − cos²θ) [1] = 2cos³θ − cos θ − 2cos θ + 2cos³θ = 4cos³θ − 3cos θ [1].
<!-- id: vce-spec12-ci-c1 -->

Explanation: One mark each: expand cos(2θ + θ), substitute the double angle formulas, replace sin²θ, and simplify to 4cos³θ − 3cos θ. Using cos 2θ = 1 − 2sin²θ is valid but makes the last step longer.

#### Trigonometric equations and general solutions

**A537.** A. π/6 and 5π/6
<!-- id: vce-spec12-te-1 -->

Explanation: sin x > 0 in quadrants 1 and 2, so x = π/6 or π − π/6 = 5π/6. Option B uses quadrant 3, where sine is negative; option C uses the angle for cos x = 1/2.

**A538.** C. 4
<!-- id: vce-spec12-te-2 -->

Explanation: cos x = −0.4 has two solutions in each period of 2π (one in quadrant 2, one in quadrant 3), and [0, 4π] covers two periods, so there are 4. Counting one period only gives 2.

**A539.** B. x = π/3 + nπ, n ∈ Z
<!-- id: vce-spec12-te-3 -->

Explanation: tan has period π, so every solution is π/3 plus a multiple of π. Using 2nπ (option A) misses x = 4π/3; the ± form belongs to cosine.

**A540.** C. x = ±π/4 + 2nπ, n ∈ Z
<!-- id: vce-spec12-te-4 -->

Explanation: cos x = cos(π/4) gives x = ±π/4 + 2nπ, since cosine is even with period 2π. Using nπ (options A and B) wrongly includes x = 3π/4, where cos x = −1/√2.

**A541.** B. x = −π/3 + 2nπ or x = −2π/3 + 2nπ, n ∈ Z
<!-- id: vce-spec12-te-5 -->

Explanation: The basic angle is π/3 and sine is negative in quadrants 3 and 4, giving −π/3 and −2π/3 (that is, 5π/3 and 4π/3) plus multiples of 2π. Option A gives the solutions of sin x = +√3/2.

**A542.** C. π/4 and 5π/4
<!-- id: vce-spec12-te-6 -->

Explanation: With 0 ≤ 2x ≤ 4π, 2x = π/2 or 5π/2, so x = π/4 or 5π/4. Stopping at 2x = π/2 (option A) forgets that the interval for 2x is two periods long; option B forgets to halve.

**A543.** A. 6
<!-- id: vce-spec12-te-7 -->

Explanation: For 0 ≤ x ≤ 2π, 3x runs over [0, 6π], three periods, each with two solutions of sin = 0.5, giving 6. Answering 2 solves sin x = 0.5 instead.

**A544.** D. 3π/4 and 7π/4
<!-- id: vce-spec12-te-8 -->

Explanation: tan x < 0 in quadrants 2 and 4, so x = π − π/4 = 3π/4 or 2π − π/4 = 7π/4. Option B gives tan x = +1.

**A545.** B. 3
<!-- id: vce-spec12-te-9 -->

Explanation: (2cos x + 1)(cos x − 1) = 0, so cos x = 1 (x = 0) or cos x = −1/2 (x = 2π/3, 4π/3): 3 solutions. A common slip is to count cos x = 1 as giving two solutions in [0, 2π), but 2π is excluded.

**A546.** A. 2 sin(x + π/6)
<!-- id: vce-spec12-te-10 -->

Explanation: R sin(x + α) = R cos α sin x + R sin α cos x, so R cos α = √3 and R sin α = 1. Then R = √(3 + 1) = 2 and tan α = 1/√3, α = π/6. Option B swaps the roles of the coefficients; option C forgets the square root.

**A547.** D. 5
<!-- id: vce-spec12-te-11 -->

Explanation: 3 sin x − 4 cos x = R sin(x − α) with R = √(9 + 16) = 5, so the maximum is 5. Adding the coefficients (option B) assumes both terms peak at the same x, which never happens.

**A548.** C. π/4 and 5π/4
<!-- id: vce-spec12-te-12 -->

Explanation: cos x ≠ 0 at any solution, so divide to get tan x = 1, giving x = π/4 or 5π/4. Option D pairs π/4 with the quadrant-4 angle, where tan x is negative.

**A549.** B. x = π/8 + nπ/2, n ∈ Z
<!-- id: vce-spec12-te-13 -->

Explanation: 2x = π/4 + nπ, so x = π/8 + nπ/2. Halving only the first term (option A) misses solutions such as x = 5π/8.

**A550.** A. π/3 and 5π/3
<!-- id: vce-spec12-te-14 -->

Explanation: sec x = 2 means cos x = 1/2, which is positive in quadrants 1 and 4: x = π/3 or 5π/3. Option B uses sin x = 1/2's basic angle; option C uses the wrong quadrants.

**A551.** B. 2π/3 and 5π/3
<!-- id: vce-spec12-te-15 -->

Explanation: x − π/6 lies in [−π/6, 11π/6], where cosine is zero at π/2 and 3π/2, so x = 2π/3 or 5π/3. Option A subtracts π/6 instead of adding it.

**A552.** B. 4
<!-- id: vce-spec12-te-16 -->

Explanation: sin x = 1/2 or sin x = −1/2, each with two solutions: π/6, 5π/6, 7π/6, 11π/6. Taking only the positive square root gives 2.

**A553.** D. 2π
<!-- id: vce-spec12-te-17 -->

Explanation: If x = α is one solution, the other is 2π − α by the symmetry of cosine, so the sum is 2π. The value 0.3 never enters the sum; π would be the sum for sine.

**A554.** A. 0.36 and 2.78
<!-- id: vce-spec12-te-18 -->

Explanation: CAS gives sin⁻¹(0.35) ≈ 0.3576, and the second solution is π − 0.3576 ≈ 2.7840. Option B adds π instead of subtracting from π; option C uses 2π − 0.3576, which solves sin x = −0.35.

**A555.** C. 3
<!-- id: vce-spec12-te-19 -->

Explanation: Solutions need |x/4| ≤ 1, so −4 ≤ x ≤ 4. Graphing both sides with CAS shows crossings at x ≈ −3.60, −2.13 and 1.25. Counting only the positive solution misses the two crossings left of the axis.

**A556.** B. the solutions x = 0 and x = π
<!-- id: vce-spec12-te-20 -->

Explanation: sin 2x − sin x = sin x(2cos x − 1) = 0. Dividing by sin x leaves only cos x = 1/2 (x = π/3) and loses sin x = 0, that is, x = 0 and x = π.

**A557.** C. x = nπ/2, n ∈ Z
<!-- id: vce-spec12-te-21 -->

Explanation: 2x = nπ, so x = nπ/2. Writing x = nπ (option A) forgets to divide by 2 and loses x = π/2.

**A558.** A. −π/6 and −5π/6
<!-- id: vce-spec12-te-22 -->

Explanation: sin x = −1/2 with basic angle π/6; in [−π, π] the negative-sine angles are −π/6 and −(π − π/6) = −5π/6. 7π/6 is a solution, but outside the interval.

**A559.** B. π/3 and 2π/3
<!-- id: vce-spec12-te-23 -->

Explanation: tan x = √3 gives π/3 and tan x = −√3 gives 2π/3 in [0, π]. Forgetting the negative root gives option A; 4π/3 is outside the interval.

**A560.** D. k = ±1
<!-- id: vce-spec12-te-24 -->

Explanation: At k = 1 the only solution is π/2, and at k = −1 it is 3π/2. For k = 0 there are two (0 and π), and for other −1 < k < 1 there are two.

**A561.** B. 3
<!-- id: vce-spec12-te-25 -->

Explanation: cos x + √3 sin x = 2cos(x − π/3), so cos(x − π/3) = 1/2 and x − π/3 = ±π/3 + 2nπ. In [0, 2π] this gives x = 0, 2π/3 and 2π. Forgetting that both endpoints 0 and 2π are included gives 2.

**A562.** C. 7π/6 and 11π/6
<!-- id: vce-spec12-te-26 -->

Explanation: cosec x = −2 means sin x = −1/2, negative in quadrants 3 and 4: x = 7π/6 or 11π/6. Option B uses the basic angle π/3, which belongs to sin x = −√3/2.

**A563.** C. 3 sin x + 4 cos x = 6
<!-- id: vce-spec12-te-27 -->

Explanation: 3 sin x + 4 cos x = 5 sin(x + α) has range [−5, 5], so it can never equal 6. It can equal 5 (option A), and sin x + cos x = √2 sin(x + π/4) can equal 1.

**A564.** A. 1.30 and 5.91
<!-- id: vce-spec12-te-28 -->

Explanation: CAS solve on [0, 2π] gives x ≈ 1.2991 and x ≈ 5.9114. Checking: sin(1.30) + 2cos(1.30) ≈ 0.964 + 0.535 ≈ 1.50. Leaving the calculator in degrees gives values that do not satisfy the equation.

**A565.** C. x = ±π/6 + nπ, n ∈ Z
<!-- id: vce-spec12-te-29 -->

Explanation: 2x = ±π/3 + 2nπ, so x = ±π/6 + nπ. Halving the angle but not the period (option A) loses half the solutions; option B forgets to halve the angle.

**A566.** A. π/2 only
<!-- id: vce-spec12-te-30 -->

Explanation: x/2 lies in [0, π], where tan = 1 only at π/4, so x = π/2. 5π/2 is outside the interval, and π/8 comes from dividing by 2 instead of multiplying.

**A567.** cos x = −√3/2, basic angle π/6, cosine negative in quadrants 2 and 3. [1] x = 5π/6 or x = 7π/6. [1]
<!-- id: vce-spec12-te-31 -->

Explanation: Common mistake: using the quadrant 1 and 4 angles π/6 and 11π/6, where cos x is positive.

**A568.** sin x = 1/√2, basic angle π/4, sine positive in quadrants 1 and 2. [1] x = π/4 + 2nπ or x = 3π/4 + 2nπ, n ∈ Z. [1]
<!-- id: vce-spec12-te-32 -->

Explanation: Common mistake: writing x = ±π/4 + 2nπ, which is the cosine form and includes −π/4, where sin x is negative.

**A569.** For 0 ≤ x ≤ π, 2x − π/3 lies in [−π/3, 5π/3]. [1] In that interval sin θ = √3/2 at θ = π/3 and 2π/3. [1] 2x = 2π/3 or π, so x = π/3 or x = π/2. [1]
<!-- id: vce-spec12-te-33 -->

Explanation: Common mistake: solving for x without first changing the interval to the one for 2x − π/3, which can add or lose solutions.

**A570.** (2 sin x + 1)(sin x − 1) = 0. [1] sin x = 1 gives x = π/2. [1] sin x = −1/2 gives x = 7π/6 or 11π/6. [1]
<!-- id: vce-spec12-te-34 -->

Explanation: Common mistake: factorising as (2 sin x − 1)(sin x + 1), which expands to 2sin²x + sin x − 1.

**A571.** Use cos²x = 1 − sin²x: 2 − 2sin²x + 3 sin x − 3 = 0, so 2sin²x − 3 sin x + 1 = 0. [1] (2 sin x − 1)(sin x − 1) = 0, so sin x = 1/2 or sin x = 1. [1] x = π/6, π/2 or 5π/6. [1]
<!-- id: vce-spec12-te-35 -->

Explanation: Common mistake: replacing cos²x by 1 + sin²x, a sign error in the Pythagorean identity.

**A572.** sin x/cos x − 2 sin x = 0, so sin x(1 − 2cos x) = 0 (cos x ≠ 0). [1] sin x = 0 gives x = 0, π or 2π. [1] cos x = 1/2 gives x = π/3 or 5π/3. [1]
<!-- id: vce-spec12-te-36 -->

Explanation: Common mistake: dividing both sides by sin x, which loses the solutions 0, π and 2π.

**A573.** R cos α = 1 and R sin α = 1, so R = √2 and α = π/4: sin x − cos x = √2 sin(x − π/4). [2] sin(x − π/4) = 1/√2, with x − π/4 in [−π/4, 7π/4], so x − π/4 = π/4 or 3π/4. [1] x = π/2 or x = π. [1]
<!-- id: vce-spec12-te-37 -->

Explanation: Common mistake: writing sin x − cos x = √2 sin(x + π/4), which gives the wrong sign on the cos x term.

**A574.** 3x = ±2π/3 + 2nπ, n ∈ Z. [1] x = ±2π/9 + 2nπ/3, n ∈ Z. [1]
<!-- id: vce-spec12-te-38 -->

Explanation: Common mistake: dividing 2π/3 by 3 but not the 2nπ, giving x = ±2π/9 + 2nπ, which misses most solutions.

**A575.** cos²x = 1/4, so cos x = 1/2 or cos x = −1/2. [1] x = π/3, 2π/3, 4π/3 or 5π/3. [1]
<!-- id: vce-spec12-te-39 -->

Explanation: Common mistake: taking only cos x = 1/2 and so finding only π/3 and 5π/3.

**A576.** One solution is π/5, and by symmetry another is π − π/5 = 4π/5. [1] x = π/5 + 2nπ or x = 4π/5 + 2nπ, n ∈ Z. [1]
<!-- id: vce-spec12-te-40 -->

Explanation: Common mistake: giving only x = π/5 + 2nπ and missing the second solution in each period.

**A577.** tan x = ±1/√3, basic angle π/6. [1] x = −5π/6, −π/6, π/6 or 5π/6. [1]
<!-- id: vce-spec12-te-41 -->

Explanation: Common mistake: keeping only tan x = 1/√3, which loses −π/6 and 5π/6.

**A578.** sin(x + π/4) = −1/√2, and for 0 ≤ x ≤ 2π, x + π/4 lies in [π/4, 9π/4]. [1] In that interval sine equals −1/√2 at 5π/4 and 7π/4. [1] x = π or x = 3π/2. [1]
<!-- id: vce-spec12-te-42 -->

Explanation: Common mistake: solving sin θ = −1/√2 on [0, 2π] and subtracting π/4 without checking the shifted interval, which risks keeping values of x outside 0 ≤ x ≤ 2π or missing ones near the ends.

**A579.** 5 sin x + 12 cos x = 13 sin(x + α), where R = √(25 + 144) = 13. [1] Maximum 13 + 2 = 15 and minimum −13 + 2 = −11. [1]
<!-- id: vce-spec12-te-43 -->

Explanation: Common mistake: adding the coefficients to get a maximum of 5 + 12 + 2 = 19.

**A580.** tan 2x = 1/√3 with 0 ≤ 2x ≤ 2π, so 2x = π/6 or 7π/6. [1] x = π/12 or x = 7π/12. [1]
<!-- id: vce-spec12-te-44 -->

Explanation: Common mistake: not doubling the interval, which loses 2x = 7π/6.

**A581.** x/2 lies in [0, 2π], where cos θ = 1/2 at θ = π/3 and 5π/3. [1] x = 2π/3 or x = 10π/3. [1]
<!-- id: vce-spec12-te-45 -->

Explanation: Common mistake: halving π/3 instead of doubling it, giving x = π/6.

**A582.** sin 2x = 2/3 with 0 ≤ 2x ≤ 2π, so 2x ≈ 0.7297 or 2x ≈ π − 0.7297 ≈ 2.4119. [1] x ≈ 0.36 or x ≈ 1.21. [1]
<!-- id: vce-spec12-te-46 -->

Explanation: Common mistake: finding x = sin⁻¹(2/3) ≈ 0.73 and forgetting to halve.

**A583.** x = 0 and x = 2π satisfy the equation, since 2(0) + 1 = 1. [1] CAS solve on [0, 2π] also gives x ≈ 2.2143 (exactly 2 tan⁻¹ 2). [1] x = 0, x ≈ 2.21 or x = 2π. [1]
<!-- id: vce-spec12-te-47 -->

Explanation: Common mistake: missing the endpoint solutions x = 0 and x = 2π because CAS was given an open interval.

**A584.** sin(πt/6) = 0.75, so πt/6 ≈ 0.8481 or π − 0.8481 ≈ 2.2935. [1] t ≈ 1.62 or t ≈ 4.38 hours after midnight. [1]
<!-- id: vce-spec12-te-48 -->

Explanation: Common mistake: solving with the calculator in degree mode.

**A585.** sin⁴x − cos⁴x = (sin²x − cos²x)(sin²x + cos²x) = sin²x − cos²x. [1] = −(cos²x − sin²x) = −cos 2x. [1] So cos 2x = −1/2 with 0 ≤ 2x ≤ 2π, giving 2x = 2π/3 or 4π/3. [1] x = π/3 or x = 2π/3. [1]
<!-- id: vce-spec12-te-49 -->

Explanation: Common mistake: writing sin²x − cos²x = cos 2x, which has the wrong sign.

**A586.** 4 sin x cos x = 2 sin 2x, so sin 2x = √3/2 with 0 ≤ 2x ≤ 2π: 2x = π/3 or 2π/3. [1] x = π/6 or x = π/3. [1]
<!-- id: vce-spec12-te-50 -->

Explanation: Common mistake: writing 4 sin x cos x = 4 sin 2x instead of 2 sin 2x.

**A587.** 3x = −π/4 + nπ; the smallest positive value is 3x = 3π/4, so x = π/4. [1]
<!-- id: vce-spec12-te-51 -->

Explanation: Common mistake: giving the negative solution x = −π/12.

**A588.** If α = sin⁻¹(1/3), the solutions are α, π − α, 2π + α and 3π − α. [1] Their sum is 6π. [1]
<!-- id: vce-spec12-te-52 -->

Explanation: Common mistake: using only one period, which gives π.

**A589.** cos x = k/2, which has two solutions in [0, 2π) when −1 < k/2 < 1. [1] So −2 < k < 2. [1]
<!-- id: vce-spec12-te-53 -->

Explanation: Common mistake: including k = ±2, where there is only one solution (x = 0 or x = π).

**A590.** cos x ≠ 0 at a solution (otherwise sin x = ±1 ≠ 0), so divide: tan x = −1. [1] x = −π/4 + nπ, n ∈ Z. [1]
<!-- id: vce-spec12-te-54 -->

Explanation: Common mistake: using 2nπ as the period, which misses x = 3π/4.

**A591.** Writing a sin x + b cos x as a single sine
<!-- id: vce-spec12-te-m1 -->
*Multi-part question · 6 marks*

**a.** \(f(x) = 2\sin\left(x + \dfrac{\pi}{3}\right)\) *(2 marks)*

1. \(R\sin(x + \alpha) = R\cos\alpha\sin x + R\sin\alpha\cos x\), so \(R\cos\alpha = 1\) and \(R\sin\alpha = \sqrt{3}\). *(1 mark)*
2. \(R = \sqrt{1 + 3} = 2\) and \(\tan\alpha = \sqrt{3}\), so \(\alpha = \dfrac{\pi}{3}\). *(1 mark)*

Common mistake: Matching \(R\cos\alpha\) to the \(\cos x\) coefficient, which gives \(\alpha = \dfrac{\pi}{6}\).

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**b.** Maximum 2 at \(x = \dfrac{\pi}{6}\); minimum \(-2\) at \(x = \dfrac{7\pi}{6}\) *(2 marks)*

1. The maximum of \(2\sin\theta\) is 2, when \(x + \dfrac{\pi}{3} = \dfrac{\pi}{2}\), so \(x = \dfrac{\pi}{6}\). *(1 mark)*
2. The minimum is \(-2\), when \(x + \dfrac{\pi}{3} = \dfrac{3\pi}{2}\), so \(x = \dfrac{7\pi}{6}\). *(1 mark)*

Common mistake: Giving \(x = \dfrac{\pi}{2}\) for the maximum, forgetting the phase shift.

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**c.** \(x = \dfrac{\pi}{2}\) or \(x = \dfrac{11\pi}{6}\) *(2 marks)*

1. \(\sin\left(x + \dfrac{\pi}{3}\right) = \dfrac{1}{2}\) with \(x + \dfrac{\pi}{3} \in \left[\dfrac{\pi}{3}, \dfrac{7\pi}{3}\right]\), so \(x + \dfrac{\pi}{3} = \dfrac{5\pi}{6}\) or \(\dfrac{13\pi}{6}\). *(1 mark)*
2. \(x = \dfrac{\pi}{2}\) or \(x = \dfrac{11\pi}{6}\). *(1 mark)*

Common mistake: Using \(x + \dfrac{\pi}{3} = \dfrac{\pi}{6}\), which is outside the shifted interval and gives a negative \(x\).

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**A592.** A quadratic equation in tan x
<!-- id: vce-spec12-te-m2 -->
*Multi-part question · 4 marks*

**a.** \((\tan x - 1)(\tan x - \sqrt{3})\) *(1 mark)*

1. The roots of \(t^2 - (1 + \sqrt{3})t + \sqrt{3}\) have sum \(1 + \sqrt{3}\) and product \(\sqrt{3}\), so they are \(1\) and \(\sqrt{3}\): \((\tan x - 1)(\tan x - \sqrt{3})\). *(1 mark)*

Common mistake: Writing \((\tan x + 1)(\tan x + \sqrt{3})\), which gives the wrong sign on the middle term.

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**b.** \(x = \dfrac{\pi}{4} + n\pi\) or \(x = \dfrac{\pi}{3} + n\pi\), \(n \in Z\) *(2 marks)*

1. \(\tan x = 1\) gives \(x = \dfrac{\pi}{4} + n\pi\). *(1 mark)*
2. \(\tan x = \sqrt{3}\) gives \(x = \dfrac{\pi}{3} + n\pi\), \(n \in Z\). *(1 mark)*

Common mistake: Using \(2n\pi\) as the period of tan, which loses half the solutions.

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**c.** \(x = \dfrac{\pi}{4}, \dfrac{\pi}{3}, \dfrac{5\pi}{4}, \dfrac{4\pi}{3}\) *(1 mark)*

1. Take \(n = 0\) and \(n = 1\): \(\dfrac{\pi}{4}, \dfrac{\pi}{3}, \dfrac{5\pi}{4}, \dfrac{4\pi}{3}\). *(1 mark)*

Common mistake: Stopping at \(n = 0\) and listing only two solutions.

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**A593.** Height on a Ferris wheel
<!-- id: vce-spec12-te-m3 -->
*Multi-part question · 5 marks*

**a.** Minimum 2 m, maximum 38 m *(1 mark)*

1. \(\cos\) ranges over \([-1, 1]\), so \(h\) ranges from \(20 - 18 = 2\) to \(20 + 18 = 38\) metres. *(1 mark)*

Common mistake: Giving the amplitude 18 as the maximum height.

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**b.** \(t \approx 10.31\) s and \(t \approx 19.69\) s *(2 marks)*

1. \(\cos\left(\dfrac{\pi t}{15}\right) = -\dfrac{5}{9}\), so \(\dfrac{\pi t}{15} \approx 2.1598\) or \(2\pi - 2.1598 \approx 4.1234\). *(1 mark)*
2. \(t \approx 10.31\) or \(t \approx 19.69\) seconds. *(1 mark)*

Common mistake: Solving \(\cos\left(\dfrac{\pi t}{15}\right) = \dfrac{5}{9}\), dropping the minus sign from \(-18\).

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**c.** About 9.38 seconds *(1 mark)*

1. The seat is above 30 m between the two times in part b: \(19.6876 - 10.3124 \approx 9.38\) s. *(1 mark)*

Common mistake: Giving the time spent below 30 m, \(30 - 9.38 = 20.62\) s, instead.

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**d.** \(t = 5\) s *(1 mark)*

1. \(\cos\left(\dfrac{\pi t}{15}\right) = \dfrac{1}{2}\), so \(\dfrac{\pi t}{15} = \dfrac{\pi}{3}\) and \(t = 5\). *(1 mark)*

Common mistake: Giving the later solution \(t = 25\).

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**A594.** A double angle equation
<!-- id: vce-spec12-te-m4 -->
*Multi-part question · 5 marks*

**a.** Use \(\cos 2x = 1 - 2\sin^2 x\) and rearrange. *(1 mark)*

1. \(1 - 2\sin^2 x = 3\sin x - 1\), so \(2\sin^2 x + 3\sin x - 2 = 0\). *(1 mark)*

Common mistake: Using \(\cos 2x = 2\sin^2 x - 1\), which has the sign reversed.

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**b.** \(\sin x = \dfrac{1}{2}\); \(\sin x = -2\) is rejected *(2 marks)*

1. \((2\sin x - 1)(\sin x + 2) = 0\), so \(\sin x = \dfrac{1}{2}\) or \(\sin x = -2\). *(1 mark)*
2. \(-1 \le \sin x \le 1\), so \(\sin x = -2\) has no solutions. *(1 mark)*

Common mistake: Trying to find \(\sin^{-1}(-2)\) instead of rejecting it.

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**c.** \(x = \dfrac{\pi}{6}\) or \(x = \dfrac{5\pi}{6}\) *(1 mark)*

1. \(\sin x = \dfrac{1}{2}\) in quadrants 1 and 2: \(x = \dfrac{\pi}{6}\) or \(\dfrac{5\pi}{6}\). *(1 mark)*

Common mistake: Including \(\dfrac{7\pi}{6}\), where \(\sin x = -\dfrac{1}{2}\).

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**d.** \(x = \dfrac{\pi}{6} + 2n\pi\) or \(x = \dfrac{5\pi}{6} + 2n\pi\), \(n \in Z\) *(1 mark)*

1. Add any multiple of the period \(2\pi\): \(x = \dfrac{\pi}{6} + 2n\pi\) or \(\dfrac{5\pi}{6} + 2n\pi\), \(n \in Z\). *(1 mark)*

Common mistake: Writing \(x = \dfrac{\pi}{6} + n\pi\), which includes \(\dfrac{7\pi}{6}\).

Topic: Trigonometric equations and general solutions (vce-spec12-trigonometric-equations)

**A595.** cos x + 4cos³x − 3cos x = 4cos³x − 2cos x = 0. [1] 2cos x(2cos²x − 1) = 0, so cos x = 0 or cos x = ±1/√2. [1] cos x = 0 gives x = π/2. [1] cos x = ±1/√2 gives x = π/4 or 3π/4. [1]
<!-- id: vce-spec12-te-c1 -->

Explanation: Common mistake: dividing by cos x, which loses x = π/2.

**A596.** Let s = sin x, so s² + s = k with −1 ≤ s ≤ 1. [1] f(s) = s² + s = (s + 1/2)² − 1/4 has its minimum −1/4 at s = −1/2, inside [−1, 1]. [1] Its maximum on [−1, 1] is at s = 1: f(1) = 2 (f(−1) = 0). [1] So −1/4 ≤ k ≤ 2. [1]
<!-- id: vce-spec12-te-c2 -->

Explanation: Common mistake: using only the endpoints s = ±1, giving 0 ≤ k ≤ 2 and missing the minimum at s = −1/2.

#### Trigonometry in three dimensions

**A597.** C. 13 cm
<!-- id: vce-spec12-three-dimensional-trigonometry-1 -->

Explanation: √(3² + 4² + 12²) = √169 = 13 cm.

**A598.** C. 67°
<!-- id: vce-spec12-three-dimensional-trigonometry-2 -->

Explanation: The diagonal of the base is 5 cm. tan θ = 12/5, so θ = 67.4°.

**A599.** D. 53.1°
<!-- id: vce-spec12-three-dimensional-trigonometry-3 -->

Explanation: Use the line from the centre to the midpoint of a side, which is 3 m long. tan θ = 4/3, so θ = 53.1°.

**A600.** C. Draw a line in each plane at right angles to the line where they meet, and find the angle between them
<!-- id: vce-spec12-three-dimensional-trigonometry-4 -->

Explanation: Both lines must be perpendicular to the line of intersection and start from the same point on it.

**A601.** B. 9.2 km
<!-- id: vce-spec12-three-dimensional-trigonometry-5 -->

Explanation: The angle between the paths is 60°. d² = 100 + 64 − 2 × 10 × 8 × cos 60° = 84, so d = 9.2 km.

**A602.** The distance from the centre to a corner is ½ × 6√2 = 3√2 m. tan θ = 4/(3√2), so θ = 43.3°.
<!-- id: vce-spec12-three-dimensional-trigonometry-6 -->

Explanation: A sloping edge ends at a corner, so use half of the diagonal and not half of the side.

**A603.** Let the height be h and the base be O. OA = h/tan 30° = √3h, and OB = h. Angle AOB = 90°, so 3h² + h² = 100². Then 4h² = 10 000 and h = 50 m.
<!-- id: vce-spec12-three-dimensional-trigonometry-7 -->

Explanation: Draw the ground triangle separately, seen from above.

**A604.** BD² = 4² + 3² = 25. BE² = 4² + 5² = 41. DE² = 3² + 5² = 34. cos BED = (41 + 34 − 25)/(2√41√34) = 50/(2√1394) = 0.6696. So angle BED = 48°.
<!-- id: vce-spec12-three-dimensional-trigonometry-8 -->

Explanation: Find all three sides with Pythagoras’ theorem first, and then use the cosine rule.

**A605.** The diagonal of the base is √(a² + a²) = √2a, and the height is a. So tan θ = a/(√2a) = 1/√2. The factor a cancels, because all cubes are similar.
<!-- id: vce-spec12-three-dimensional-trigonometry-9 -->

Explanation: The angle is about 35.3°.

**A606.** Let M be the midpoint of the edge where the two faces meet. The line in each face from M to the opposite vertex is perpendicular to this edge and has length √(2² − 1²) = √3. The two opposite vertices are 2 apart. By the cosine rule, cos θ = (3 + 3 − 4)/(2 × √3 × √3) = 2/6 = 1/3.
<!-- id: vce-spec12-three-dimensional-trigonometry-c1 -->

Explanation: So the angle is about 70.5°.

#### Inverse circular functions and sum formulas

**A607.** A. −π/6
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-1 -->

Explanation: The range of sin⁻¹ is [−π/2, π/2]. In this interval, sin(−π/6) = −1/2.

**A608.** B. 2π/3
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-2 -->

Explanation: The range of cos⁻¹ is [0, π], and cos(2π/3) = −1/2.

**A609.** A. (0, 2π)
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-3 -->

Explanation: tan⁻¹(x) is between −π/2 and π/2. Doubling gives (−π, π), and adding π gives (0, 2π). The end values are never reached.

**A610.** C. [0, 1]
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-4 -->

Explanation: −1 ≤ 2x − 1 ≤ 1 gives 0 ≤ 2x ≤ 2, so 0 ≤ x ≤ 1.

**A611.** B. π/6
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-5 -->

Explanation: 5π/6 is outside the range of sin⁻¹. sin(5π/6) = 1/2, and sin⁻¹(1/2) = π/6.

**A612.** B. Different values of x give the same value of y
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-6 -->

Explanation: Only a one-to-one function has an inverse function. sin x is one-to-one on [−π/2, π/2].

**A613.** B. sin(A + B) + sin(A − B)
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-7 -->

Explanation: Add the expansions of sin(A + B) and sin(A − B). The terms in cos A sin B cancel.

**A614.** B. 2 sin 3x cos 2x
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-8 -->

Explanation: sin P + sin Q = 2 sin((P + Q)/2) cos((P − Q)/2), with P = 5x and Q = x.

**A615.** sin 75° cos 15° = ½(sin 90° + sin 60°) = ½(1 + √3/2) = (2 + √3)/4.
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-9 -->

Explanation: Check: this is about 0.933, which equals cos²15°.

**A616.** If θ = sin⁻¹(3/5), θ is acute and cos θ = 4/5. If φ = tan⁻¹(1/3), a right-angled triangle gives sin φ = 1/√10 and cos φ = 3/√10. So sin 2φ = 2 × 1/√10 × 3/√10 = 3/5.
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-10 -->

Explanation: Naming the angle makes the expression easier to work with.

**A617.** cos 3x + cos x = 2 cos 2x cos x = 0. cos x = 0 gives x = π/2. cos 2x = 0 gives 2x = π/2 or 3π/2, so x = π/4 or 3π/4. The solutions are π/4, π/2 and 3π/4.
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-11 -->

Explanation: Changing the sum to a product lets you use the null factor law.

**A618.** sin 3x + sin x = 2 sin 2x cos x. cos 3x + cos x = 2 cos 2x cos x. Where cos x ≠ 0 and cos 2x ≠ 0, dividing gives sin 2x/cos 2x = tan 2x.
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-12 -->

Explanation: The factor 2 cos x cancels.

**A619.** The domain is −3 ≤ x ≤ 3. The range of cos⁻¹ is [0, π], so the range is [0, 2π] moved down by π, or [−π, π]. The endpoints are (−3, π) and (3, −π).
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-13 -->

Explanation: The graph falls from left to right, as cos⁻¹ is a decreasing function.

**A620.** Let A = tan⁻¹(1/2) and B = tan⁻¹(1/3). tan(A + B) = (1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1. A and B are both between 0 and π/4, so 0 < A + B < π/2. The only angle in this interval with a tangent of 1 is π/4.
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-14 -->

Explanation: The last step matters, as tan θ = 1 has infinitely many solutions.

**A621.** Let θ = sin⁻¹(x), so x = sin θ with −π/2 ≤ θ ≤ π/2. Then cos(π/2 − θ) = sin θ = x. As 0 ≤ π/2 − θ ≤ π, this angle is in the range of cos⁻¹, so cos⁻¹(x) = π/2 − θ. So sin⁻¹(x) + cos⁻¹(x) = π/2.
<!-- id: vce-spec12-inverse-circular-functions-and-sum-formulas-c1 -->

Explanation: You must check that π/2 − θ lies in the range of cos⁻¹.

### Vectors in the plane

#### Vector operations

**A622.** A. 5
<!-- id: vce-spec12-vo-1 -->

Explanation: |a| = √(3² + (−4)²) = √25 = 5. The value 7 adds the components, and 25 forgets the square root.

**A623.** B. (3/5)i − (4/5)j
<!-- id: vce-spec12-vo-2 -->

Explanation: |6i − 8j| = 10, so divide by 10: (3/5)i − (4/5)j. The option with sevenths divides by 6 + 8 = 14 instead of the magnitude.

**A624.** C. 5i − j
<!-- id: vce-spec12-vo-3 -->

Explanation: 2a = 4i + 2j, so 2a − b = (4 + 1)i + (2 − 3)j = 5i − j. The option 5i + 5j has a sign error on the j-component.

**A625.** D. −3
<!-- id: vce-spec12-vo-4 -->

Explanation: Parallel vectors have proportional components: 2/6 = k/(−9), so k = −3. The option 3 ignores the sign.

**A626.** A. 3i + 4j
<!-- id: vce-spec12-vo-5 -->

Explanation: AB = b − a = (4 − 1)i + (2 − (−2))j = 3i + 4j. The option −3i − 4j is BA.

**A627.** B. 150°
<!-- id: vce-spec12-vo-6 -->

Explanation: The vector is in the second quadrant with reference angle 30° since tan = 1/√3, so the angle is 180° − 30° = 150°. The option 30° ignores the quadrant.

**A628.** C. 5√3 N
<!-- id: vce-spec12-vo-7 -->

Explanation: The horizontal component is 10 cos 30° = 5√3 N. The option 5 N uses sin 30°, which is the vertical component.

**A629.** D. c − a
<!-- id: vce-spec12-vo-8 -->

Explanation: AC = AO + OC = −a + c = c − a. The option a − c is the vector CA.

**A630.** A. 4i + 2j
<!-- id: vce-spec12-vo-9 -->

Explanation: Midpoint = ½(a + b) = ½(8i + 4j) = 4i + 2j. The option 2i + 3j is half of AB, not the midpoint.

**A631.** B. Displacement
<!-- id: vce-spec12-vo-10 -->

Explanation: Displacement has both magnitude and direction. Speed, distance and mass have magnitude only.

**A632.** C. 2√13
<!-- id: vce-spec12-vo-11 -->

Explanation: |ka| = k√13 = 26, so k = 26/√13 = 2√13. The value 2 results from taking |a| = 13 instead of √13.

**A633.** D. √29 m/s
<!-- id: vce-spec12-vo-12 -->

Explanation: The velocity is 5i + 2j, so its speed is √(25 + 4) = √29 m/s. The option 7 simply adds the speeds.

**A634.** 3a = 6i − 15j and 2b = −6i + 2j [1]. 3a + 2b = (6 − 6)i + (−15 + 2)j = −13j [1].
<!-- id: vce-spec12-vo-13 -->

Explanation: First mark: correct 3a and 2b. Second mark: −13j, with the i components cancelling. Writing 0i − 13j is fine, but leaving out the j coefficient's sign is not.

**A635.** |p| = √(25 + 144) = 13 [1]. The unit vector is (−5i + 12j)/13 [1]. Multiplying by 26 gives −10i + 24j [1].
<!-- id: vce-spec12-vo-14 -->

Explanation: One mark for |p| = 13, one for the unit vector, and one for −10i + 24j. Multiplying p by 26 without dividing by its magnitude first gives a vector 13 times too long.

**A636.** AB = (3 − (−1))i + (5 − 2)j = 4i + 3j [1]. BC = (7 − 3)i + (8 − 5)j = 4i + 3j [1]. AB = BC, so the segments are parallel and share the point B; hence A, B and C lie on one line [1].
<!-- id: vce-spec12-vo-15 -->

Explanation: One mark each for AB and BC (or AC), and one for concluding they're parallel with a common point. Showing parallel vectors without noting the shared point doesn't prove collinearity.

**A637.** |v| = √(4 + 12) = 4 [1]. The reference angle satisfies tan α = 2√3/2 = √3, so α = 60° [1]. The vector is in the second quadrant, so the angle is 180° − 60° = 120° [1].
<!-- id: vce-spec12-vo-16 -->

Explanation: One mark for |v| = 4, one for the reference angle 60°, and one for 120° in the second quadrant. Taking tan⁻¹(−√3) directly gives −60°, the wrong quadrant.

**A638.** The first force is 50 cos 40° i + 50 sin 40° j ≈ 38.3i + 32.1j [1]. The resultant is ≈ 58.3i + 32.1j N [1]. Its magnitude is √(58.3² + 32.1²) ≈ 66.6 N [1].
<!-- id: vce-spec12-vo-17 -->

Explanation: One mark for resolving the 50 N force, one for the resultant 58.3i + 32.1j, and one for 66.6 N. Adding magnitudes (70 N) ignores direction.

**A639.** a + λb = (2 + λ)i + (3 − 2λ)j [1]. Parallel to 3i + j means (2 + λ)/3 = (3 − 2λ)/1 [1]. Then 2 + λ = 9 − 6λ, so 7λ = 7 and λ = 1 [1].
<!-- id: vce-spec12-vo-18 -->

Explanation: One mark for a + λb, one for the parallel condition as equal ratios, and one for λ = 1. Setting the vectors equal rather than proportional is the common error.

**A640.** Taking i as east and j as north, the velocity is 2.5i + 6j [1]. Speed = √(6.25 + 36) = √42.25 = 6.5 m/s [1]. The angle east of north satisfies tan θ = 2.5/6 = 5/12, so θ ≈ 22.6° [1]. The bearing is about 023° [1].
<!-- id: vce-spec12-vo-19 -->

Explanation: One mark for the velocity vector, one for speed 6.5 m/s, one for the angle of about 22.6°, and one for the bearing 023°. Giving the angle from east (67°) as the bearing is the usual mistake.

**A641.** D. 8i − 6j
<!-- id: vce-spec12-vo-20 -->

Explanation: PQ = Q − P = (5 − (−3))i + (−2 − 4)j = 8i − 6j. The tempting answer −8i + 6j is P − Q, which is the vector QP pointing the opposite way.

**A642.** B. 10 km
<!-- id: vce-spec12-vo-21 -->

Explanation: The displacement is 6i − 8j km, of magnitude √(36 + 64) = 10 km. The tempting answer 14 km adds the distances travelled, which gives total distance rather than the magnitude of the displacement.

**A643.** D. 13 N at 22.6° below the positive x-axis
<!-- id: vce-spec12-vo-22 -->

Explanation: The magnitude is √(12² + 5²) = 13 N and the direction angle is tan⁻¹(5/12) ≈ 22.6°; since the vertical component is negative, the force points below the positive x-axis. The tempting 67.4° comes from using tan⁻¹(12/5), which measures the angle from the vertical rather than from the x-axis.

**A644.** OP = (1/3)a and OQ = (1/2)b. [1] Hence PQ = OQ − OP = −(1/3)a + (1/2)b. [1]
<!-- id: vce-spec12-vo-23 -->

Explanation: One mark for writing the position vectors of P and Q relative to O, and one for subtracting to get PQ pointing from P to Q.

**A645.** The unit vector in the direction of 3i − 4j is (3i − 4j)/5, since |3i − 4j| = 5. [1] The opposite direction is (−3i + 4j)/5, so multiplying by 10 gives −6i + 8j. [1]
<!-- id: vce-spec12-vo-24 -->

Explanation: One mark for finding the magnitude 5 and the unit vector, and one for negating the direction and scaling to length 10.

**A646.** The position vector of B is a + c [1]. M is the midpoint of AB, so OM = a + ½c [1]. N is the midpoint of BC, so ON = OB − ½a = ½a + c, since BC = −a [1]. Then MN = ON − OM = (½a + c) − (a + ½c) = ½(c − a) = ½AC, so MN is parallel to AC and half its length [1].
<!-- id: vce-spec12-vo-c1 -->

Explanation: One mark each for OB = a + c, OM, ON, and showing MN = ½(c − a) = ½AC. Getting ON wrong usually comes from adding instead of subtracting half of a.

#### Scalar product and projections

**A647.** A. 5
<!-- id: vce-spec12-sp-1 -->

Explanation: a · b = 2×4 + 3×(−1) = 8 − 3 = 5. The value 11 comes from dropping the negative sign on the j-component.

**A648.** B. 6
<!-- id: vce-spec12-sp-2 -->

Explanation: a · b = |a||b|cos 60° = 3 × 4 × 1/2 = 6. Using 12 forgets the cosine factor.

**A649.** C. 2
<!-- id: vce-spec12-sp-3 -->

Explanation: a · b = 12 − 6k = 0, so k = 2. The value −2 comes from a sign error when solving 12 − 6k = 0.

**A650.** D. 15
<!-- id: vce-spec12-sp-4 -->

Explanation: Parallel means b = λa, so λ = 6/2 = 3 and m = 3 × 5 = 15. The value −12/5 is the answer for perpendicular vectors.

**A651.** B. 45°
<!-- id: vce-spec12-sp-5 -->

Explanation: a · b = 5, |a| = √10, |b| = √5, so cos θ = 5/√50 = 1/√2 and θ = 45°. 135° would need a negative dot product.

**A652.** C. 29
<!-- id: vce-spec12-sp-6 -->

Explanation: a · a = |a|² = 2² + (−5)² = 29. The value √29 is |a|, not |a|², and −21 comes from subtracting the squares.

**A653.** D. 23/5
<!-- id: vce-spec12-sp-7 -->

Explanation: a · b = 15 + 8 = 23 and |b| = 5, so the scalar resolute is a · b/|b| = 23/5. Dividing by |b|² = 25 gives the coefficient of the vector resolute, not the scalar resolute.

**A654.** A. 3i + 3j
<!-- id: vce-spec12-sp-8 -->

Explanation: a · b = 6 and b · b = 2, so the vector resolute is (6/2)b = 3i + 3j. The value 3√2 is the scalar resolute, which should multiply a unit vector, not b.

**A655.** C. −i + 2j
<!-- id: vce-spec12-sp-9 -->

Explanation: a · b = 10 and b · b = 5, so the vector resolute is 2b = 4i + 2j. The perpendicular component is a − 2b = −i + 2j, not the resolute itself.

**A656.** D. 2i + 3j and 3i − 2j
<!-- id: vce-spec12-sp-10 -->

Explanation: Only (2i + 3j) · (3i − 2j) = 6 − 6 = 0. The other pairs give 12, 12 and −5.

**A657.** A. 5
<!-- id: vce-spec12-sp-11 -->

Explanation: |a + b|² = |a|² + 2a · b + |b|² = 9 + 0 + 16 = 25, so |a + b| = 5. Adding the magnitudes (7) ignores the right angle.

**A658.** B. 33/65
<!-- id: vce-spec12-sp-12 -->

Explanation: a · b = 48 − 15 = 33, |a| = 5, |b| = 13, so cos θ = 33/65. Forgetting to divide by |a| gives 33/13.

**A659.** a · b = 5×3 + (−2)×4 = 15 − 8 = 7 [1]
<!-- id: vce-spec12-sp-13 -->

Explanation: The mark needs the scalar product 15 − 8 = 7, found by multiplying matching i parts and matching j parts, then adding. Multiplying the i and j parts crosswise is the usual slip.

**A660.** a · b = 6 − 4 = 2, |a| = √10, |b| = √20, so cos θ = 2/√200 = √2/10 [1]. θ ≈ 81.9° [1]
<!-- id: vce-spec12-sp-14 -->

Explanation: First mark: a · b = 2 and the magnitudes, giving cos θ = √2/10. Second mark: θ ≈ 81.9°. Rounding cos θ too early can shift the answer by a tenth of a degree.

**A661.** a · b = 4(k + 1) − 3k = 0 [1]. So k + 4 = 0 and k = −4 [1]
<!-- id: vce-spec12-sp-15 -->

Explanation: First mark: set a · b = 4(k + 1) − 3k = 0. Second mark: k = −4. Forgetting to distribute the 4 over (k + 1) is the common error.

**A662.** a · b = 21 + 4 = 25 and |b| = 5, so the scalar resolute is 25/5 = 5 [1]. Vector resolute = 5 × (3i + 4j)/5 = 3i + 4j [1]. Perpendicular component = a − (3i + 4j) = 4i − 3j [1]
<!-- id: vce-spec12-sp-16 -->

Explanation: One mark each for the scalar resolute 5, the vector resolute 3i + 4j, and the perpendicular component 4i − 3j. Dividing by |a| instead of |b| gives the wrong resolute.

**A663.** BA = (−3, −4) and BC = (4, −3) [1]. BA · BC = −12 + 12 [1] = 0, so BA ⊥ BC and angle ABC = 90° [1]
<!-- id: vce-spec12-sp-17 -->

Explanation: One mark for BA and BC, one for the dot product, and one for concluding the angle is 90°. Using AB and BC (not both from B) gives the exterior angle, though the dot product is still zero here.

**A664.** a + λb = (2 + λ)i + (1 + 3λ)j [1]. (a + λb) · b = (2 + λ) + 3(1 + 3λ) = 5 + 10λ = 0 [1]. λ = −1/2 [1]
<!-- id: vce-spec12-sp-18 -->

Explanation: One mark for a + λb, one for setting its dot product with b to zero, and one for λ = −1/2. Dotting with a instead of b answers a different question.

**A665.** |a + b|² = (a + b) · (a + b) [1] = |a|² + 2a · b + |b|² [1]. a · b = 2×3×cos 60° = 3 [1]. |a + b|² = 4 + 6 + 9 = 19, so |a + b| = √19 [1]
<!-- id: vce-spec12-sp-19 -->

Explanation: One mark each: write |a + b|² as a dot product, expand to |a|² + 2a · b + |b|², find a · b = 3, and get √19. Writing |a + b| = |a| + |b| = 5 ignores the angle.

**A666.** A. −5
<!-- id: vce-spec12-sp-20 -->

Explanation: The scalar product is 1 × 3 + 2 × (−4) = 3 − 8 = −5. The tempting answer 11 comes from adding the products of the coefficients with a sign error, treating 2 × (−4) as +8.

**A667.** C. 120°
<!-- id: vce-spec12-sp-21 -->

Explanation: From a · b = |a||b|cos θ we get cos θ = −5/(5 × 2) = −1/2, so θ = 120°. The tempting answer 60° uses the same cosine size but ignores the negative sign, which places the angle in the second quadrant.

**A668.** A. √29
<!-- id: vce-spec12-sp-22 -->

Explanation: Expanding gives |a − b|² = |a|² − 2a · b + |b|² = 4 − 0 + 25 = 29, so |a − b| = √29. The tempting answer √21 subtracts instead of adding the two squared lengths, forgetting that −2a · b = 0 contributes nothing.

**A669.** B. 3/2
<!-- id: vce-spec12-sp-23 -->

Explanation: Perpendicular vectors have zero scalar product: 2 × 3 + p × (−4) = 6 − 4p = 0, so p = 3/2. The tempting answer −3/2 gives 6 + 6 = 12, which is not zero.

**A670.** AB = (2, 3) and AC = (3, −2). [1] AB · AC = 2 × 3 + 3 × (−2) = 0, so the angle ∠BAC is 90°. [1] Also |AB| = √13 and |AC| = √13, so the two sides meeting at A are equal; the triangle is right-angled and isosceles. [1]
<!-- id: vce-spec12-sp-24 -->

Explanation: Marks for the two side vectors, for the zero scalar product giving a right angle at A, and for comparing |AB| and |AC| to identify the triangle as right-angled and isosceles.

**A671.** First a · b = |a||b|cos 60° = 2 × 3 × 1/2 = 3. [1] Then |2a − b|² = 4|a|² − 4a · b + |b|² = 4 × 4 − 4 × 3 + 9. [1] This equals 16 − 12 + 9 = 13, so |2a − b| = √13. [1]
<!-- id: vce-spec12-sp-25 -->

Explanation: Marks for evaluating the scalar product, for the correct expansion of |2a − b|² including the middle term −4a · b, and for the final answer √13.

**A672.** B. 18/√17
<!-- id: vce-spec12-sp-c1 -->

Explanation: OB · OA = 13 and |OA|² = 17, so the resolute is (13/17)(4, 1). The perpendicular component is (−18/17, 72/17), with magnitude (18/17)√17 = 18/√17. The value 13/√17 is the scalar resolute, not the perpendicular distance.

#### Vector geometry and proof

**A673.** B. (4, 1)
<!-- id: vce-spec12-vg-1 -->

Explanation: Midpoint = ((2 + 6)/2, (−3 + 5)/2) = (4, 1). The point (8, 2) is the sum of the position vectors, not half of it.

**A674.** D. (3a + 2b)/5
<!-- id: vce-spec12-vg-2 -->

Explanation: P = a + (2/5)(b − a) = (3a + 2b)/5. The option (2a + 3b)/5 has the weights the wrong way round.

**A675.** A. 14
<!-- id: vce-spec12-vg-3 -->

Explanation: AB = (2, 6) and AC = (4, k − 2). Collinear needs AC = 2AB, so k − 2 = 12 and k = 14.

**A676.** C. (5, 4)
<!-- id: vce-spec12-vg-4 -->

Explanation: AB = DC, so C = D + AB = (1 + 4, 3 + 1) = (5, 4). Equivalently, with A at the origin, c = b + d. The option (3, 2) reverses the subtraction in one coordinate.

**A677.** A. AB = DC as vectors
<!-- id: vce-spec12-vg-5 -->

Explanation: A parallelogram has one pair of opposite sides equal and parallel, so AB = DC as vectors. Equal lengths alone do not give parallel sides, and AB · BC = 0 only gives a right angle.

**A678.** B. (p + q) · (p − q) = 0
<!-- id: vce-spec12-vg-6 -->

Explanation: The diagonals are p + q and p − q, and (p + q) · (p − q) = |p|² − |q|² = 0 exactly when |p| = |q|. The condition p · q = 0 gives a rectangle instead.

**A679.** C. (0, 2)
<!-- id: vce-spec12-vg-7 -->

Explanation: AB = (9, −6), so P = A + (1/3)AB = (−3 + 3, 4 − 2) = (0, 2). The point (3, 0) corresponds to the ratio 2 : 1.

**A680.** D. A, B, C are collinear with AB : BC = 1 : 2
<!-- id: vce-spec12-vg-8 -->

Explanation: AB = (3, 1) and BC = (6, 2) = 2AB, so the points are collinear and AB : BC = 1 : 2. B is not the midpoint because BC is twice AB.

**A681.** B. (b − a)/2
<!-- id: vce-spec12-vg-9 -->

Explanation: MN = ON − OM = b/2 − a/2 = (b − a)/2, which is half of AB. Reversing the order gives (a − b)/2, which is NM.

**A682.** A. a rhombus that is not a rectangle
<!-- id: vce-spec12-vg-10 -->

Explanation: AB = (4, 1) = DC, so it is a parallelogram. |AB| = |BC| = √17 with BC = (1, 4), so it is a rhombus, and AB · BC = 8 ≠ 0, so the angles are not right angles.

**A683.** D. 10 km
<!-- id: vce-spec12-vg-11 -->

Explanation: PQ = (9 − 3)i + (−4 − 4)j = 6i − 8j, so |PQ| = √(36 + 64) = 10 km. Adding the components (14) is not the distance.

**A684.** C. (3, 3)
<!-- id: vce-spec12-vg-12 -->

Explanation: M = (4, 3.5), so AM = (3, 1.5) and G = A + (2/3)AM = (3, 3), which is the centroid (a + b + c)/3. The point (4, 3.5) is M itself.

**A685.** Midpoint = ((−2 + 8)/2, (7 + (−1))/2) = (3, 3) [1]
<!-- id: vce-spec12-vg-13 -->

Explanation: The mark needs the midpoint (3, 3), found by adding matching coordinates and halving each sum. Subtracting coordinates instead of averaging them is the common slip and gives the wrong point.

**A686.** AB = (−10, −5), and AP = (3/5)AB = (−6, −3) [1]. P = (2 − 6, 5 − 3) = (−4, 2) [1]
<!-- id: vce-spec12-vg-14 -->

Explanation: First mark: AP = (3/5)AB. Second mark: P = (−4, 2). Using 3/2 of AB treats the ratio as a fraction of AP over PB rather than of the whole.

**A687.** AB = (3, 1) and AC = (9, 3) [1]. AC = 3AB, and the vectors share the point A, so A, B, C are collinear [1]
<!-- id: vce-spec12-vg-15 -->

Explanation: First mark: AB and AC. Second mark: AC = 3AB with the shared point A, so collinear. Showing only that the vectors are parallel without the common point is incomplete.

**A688.** PQ = (4, 1) and SR = (4, 1) [1]. PQ = SR, so PQRS is a parallelogram [1]. QR = (3, 4) and PQ · QR = 12 + 4 = 16 ≠ 0, so the angle at Q is not 90° and it is not a rectangle [1]
<!-- id: vce-spec12-vg-16 -->

Explanation: One mark for PQ = SR, one for concluding a parallelogram, and one for a non-zero dot product at a vertex showing it isn't a rectangle. Comparing side lengths alone doesn't rule out a rectangle.

**A689.** Let AB = b and AC = c, so AM = b/2 and AN = c/2 [1]. MN = AN − AM = (c − b)/2 [1]. BC = c − b, so MN = (1/2)BC, hence MN ∥ BC and MN = (1/2)BC [1]
<!-- id: vce-spec12-vg-17 -->

Explanation: One mark for setting up AB and AC vectors, one for MN = (c − b)/2, and one for comparing with BC. A diagram with measurements isn't a vector proof.

**A690.** Let OABC be a parallelogram with OA = a and OC = c, so OB = a + c [1]. The midpoint of OB has position (a + c)/2 [1]. The midpoint of AC has position (a + c)/2, the same point, so the diagonals bisect each other [1]
<!-- id: vce-spec12-vg-18 -->

Explanation: One mark for setting up the parallelogram with OB = a + c, one for the midpoint of OB, and one for showing the midpoint of AC is the same. Assuming the diagonals meet at their midpoints assumes the result.

**A691.** Let O be the centre, AB a diameter and P on the circle. Take OA = a, OB = −a and OP = p, with |p| = |a| [1]. AP = p − a and BP = p + a [1]. AP · BP = (p − a) · (p + a) = |p|² − |a|² [1] = 0, so AP ⊥ BP and angle APB = 90° [1]
<!-- id: vce-spec12-vg-19 -->

Explanation: One mark each: set up vectors with |p| = |a|, find AP and BP, expand the dot product to |p|² − |a|², and conclude it equals 0. Forgetting that OB = −a breaks the expansion.

**A692.** A. (1/3)a + (2/3)b
<!-- id: vce-spec12-vg-20 -->

Explanation: OQ = OA + (2/3)AB = a + (2/3)(b − a) = (1/3)a + (2/3)b. The tempting option (2/3)a + (1/3)b corresponds to AQ : QB = 1 : 2, since Q would then be closer to A.

**A693.** D. (1/3)(a + b)
<!-- id: vce-spec12-vg-21 -->

Explanation: OM = (a + b)/2, and OG = (2/3)OM = (2/3)(a + b)/2 = (1/3)(a + b), so G is the centroid of the triangle. The tempting option (1/2)(a + b) is the vector OM itself, which is the midpoint of AB, not the point two-thirds of the way along the median.

**A694.** C. collinear, with B between A and C
<!-- id: vce-spec12-vg-22 -->

Explanation: AB = (3, 2) and BC = (6, 4) = 2AB, so the vectors are parallel and share the point B; hence the points are collinear with B between A and C. The tempting option placing A in the middle would require AB and AC to point in opposite directions, but they point the same way.

**A695.** C. (5, 2)
<!-- id: vce-spec12-vg-23 -->

Explanation: P = A + (3/4)(B − A) = (2, −1) + (3/4)(4, 4) = (2 + 3, −1 + 3) = (5, 2). The tempting answer (4, 1) is the midpoint of AB, which would correspond to AP : PB = 1 : 1 rather than 3 : 1.

**A696.** AB = (2, −1) and DC = C − D = (2, −1), so AB = DC and ABCD is a parallelogram. [1] The diagonals are AC = (3, 1) and BD = D − B = (−1, 3). [1] Their scalar product is 3 × (−1) + 1 × 3 = 0, so the diagonals are perpendicular. [1] A parallelogram with perpendicular diagonals is a rhombus (also AB and BC both have length √5). [1]
<!-- id: vce-spec12-vg-24 -->

Explanation: Marks for the parallelogram argument, for writing both diagonal vectors, for the zero scalar product, and for concluding the quadrilateral is a rhombus.

**A697.** AB = (3, 2) and DC = C − D = (3, 2). [1] Since AB = DC, the sides AB and DC are equal in length and parallel, so ABCD is a parallelogram. [1] The adjacent side BC = (4, −2) has length √20, while |AB| = √13; since adjacent sides are not equal, ABCD is not a rhombus. [1]
<!-- id: vce-spec12-vg-25 -->

Explanation: Marks for showing one pair of opposite sides are equal and parallel as vectors, for concluding it is a parallelogram, and for comparing adjacent side lengths to rule out a rhombus.

**A698.** OM = (a + b)/2, so OG = (a + b)/3 [1]. AG = OG − OA = (b − 2a)/3 [1]. ON = b/2, so AN = b/2 − a [1]. AG = (2/3)AN, so AG is parallel to AN and shares A, hence A, G, N are collinear [1]
<!-- id: vce-spec12-vg-c1 -->

Explanation: One mark each for OG, AG, AN, and showing AG = (2/3)AN with the common point A. Getting OM wrong (as a + b instead of half of it) carries through every step.

#### Relative velocity and statics

**A699.** A. 4i + 3j
<!-- id: vce-spec12-relative-velocity-and-statics-1 -->

Explanation: v_{A} − v_{B} = (3 + 1)i + (4 − 1)j = 4i + 3j.

**A700.** C. 2i − 5j
<!-- id: vce-spec12-relative-velocity-and-statics-2 -->

Explanation: The sum of the forces is zero. The first two add to −2i + 5j, so F = 2i − 5j.

**A701.** B. 14 J
<!-- id: vce-spec12-relative-velocity-and-statics-3 -->

Explanation: W = F · s = 4 × 5 + 3 × (−2) = 14 J.

**A702.** B. 20 N
<!-- id: vce-spec12-relative-velocity-and-statics-4 -->

Explanation: Vertically, 2T sin 30° = 20, so T = 20 N.

**A703.** B. 014°
<!-- id: vce-spec12-relative-velocity-and-statics-5 -->

Explanation: tan θ = 50/200, so the path is 14° east of north.

**A704.** D. 9i − 6j
<!-- id: vce-spec12-relative-velocity-and-statics-6 -->

Explanation: a = F/m = 3i − 2j, and v = at = 9i − 6j.

**A705.** The part of the swimmer’s velocity upstream must be 1 m/s, so sin θ = 1/2 and θ = 30° upstream from the line straight across. The speed across is 2 cos 30° = √3 m/s. The time is 60/√3 = 35 s.
<!-- id: vce-spec12-relative-velocity-and-statics-7 -->

Explanation: Swimming straight across takes only 30 s, but the swimmer would land 30 m downstream.

**A706.** Let the tensions be S (at 30°) and T (at 60°). Horizontally, S cos 30° = T cos 60°, so T = √3S. Vertically, S sin 30° + T sin 60° = 50, so S/2 + 3S/2 = 50. So S = 25 N and T = 25√3 N (about 43.3 N).
<!-- id: vce-spec12-relative-velocity-and-statics-8 -->

Explanation: The strings are perpendicular, so a right-angled triangle of forces gives the same answers.

**A707.** Equal x-coordinates: 2 + 3t = 10 − t, so t = 2. At t = 2, the y-coordinates are 1 + 4 = 5 and 7 − 2 = 5, which are equal. So the particles collide at t = 2, at the point (8, 5).
<!-- id: vce-spec12-relative-velocity-and-statics-9 -->

Explanation: Paths can cross without a collision, so both coordinates must agree at the same time.

**A708.** After t hours, the position of B relative to A is (10 − 3t)i + 4tj. The square of the distance is (10 − 3t)² + 16t² = 25t² − 60t + 100. This is smallest when t = 60/50 = 1.2 hours. The square is then 36 − 72 + 100 = 64, so the shortest distance is 8 km, at 1:12 pm.
<!-- id: vce-spec12-relative-velocity-and-statics-c1 -->

Explanation: At the closest point, the relative position is perpendicular to the relative velocity.

### Complex numbers

#### Complex arithmetic

**A709.** C. −i
<!-- id: vce-spec12-ca-1 -->

Explanation: i⁴ = 1, so i²³ = (i⁴)⁵ × i³ = i³ = −i. The value i would come from i²³ ≡ i¹ by miscounting the remainder.

**A710.** A. 11 + 10i
<!-- id: vce-spec12-ca-2 -->

Explanation: 3 + 12i − 2i − 8i² = 3 + 10i + 8 = 11 + 10i. The value −5 comes from treating i² as +1.

**A711.** D. (−8 + 9i)/5
<!-- id: vce-spec12-ca-3 -->

Explanation: Multiply by (1 + 2i)/(1 + 2i): (2 + 4i + 5i + 10i²)/5 = (−8 + 9i)/5. The 12 comes from using i² = +1.

**A712.** B. 25
<!-- id: vce-spec12-ca-4 -->

Explanation: z · z̄ = |z|² = 4² + 3² = 25. The value 5 is |z|, not |z|².

**A713.** D. 4
<!-- id: vce-spec12-ca-5 -->

Explanation: (2 + i)² = 4 + 4i + i² = 3 + 4i, so Im(z) = 4. The value 3 is the real part.

**A714.** A. x = 3, y = 6
<!-- id: vce-spec12-ca-6 -->

Explanation: The left side is 3x − yi. Equating real and imaginary parts gives 3x = 9 and −y = −6, so x = 3 and y = 6.

**A715.** B. 3√2 i
<!-- id: vce-spec12-ca-7 -->

Explanation: √(−18) = √18 × i = 3√2 i. The value −3√2 is real, but a square root of a negative number must be imaginary.

**A716.** C. −4
<!-- id: vce-spec12-ca-8 -->

Explanation: (1 + i)² = 2i, so (1 + i)⁴ = (2i)² = 4i² = −4. The value 4 forgets that i² = −1.

**A717.** A. 4 − 7i
<!-- id: vce-spec12-ca-9 -->

Explanation: 3z̄ = 6 − 9i and 2w = 2 − 2i, so 3z̄ − 2w = 4 − 7i. The value 4 − 11i comes from mishandling the sign of −2w.

**A718.** D. 3 − i
<!-- id: vce-spec12-ca-10 -->

Explanation: (3 − i)² = 9 − 6i + i² = 8 − 6i. The number 3 + i squares to 8 + 6i, the conjugate.

**A719.** C. x = 2, y = 1
<!-- id: vce-spec12-ca-11 -->

Explanation: x + yi = 5i/(1 + 2i) = 5i(1 − 2i)/5 = i + 2 = 2 + i. Check: (2 + i)(1 + 2i) = 2 + 4i + i − 2 = 5i.

**A720.** B. 1 + 4i
<!-- id: vce-spec12-ca-12 -->

Explanation: With z = x + yi, z + 2z̄ = 3x − yi = 3 − 4i, so x = 1 and y = 4. The option 1 − 4i forgets that the conjugate flips the sign of y.

**A721.** i⁴⁵ = i and i⁴⁶ = i² = −1, so the sum is −1 + i [1]
<!-- id: vce-spec12-ca-13 -->

Explanation: The mark needs −1 + i, using powers of i in cycles of four. Calculating i⁴⁶ as 1 or −i is the usual slip.

**A722.** (4 + 3i)(2 + i)/((2 − i)(2 + i)) = (8 + 4i + 6i + 3i²)/5 [1] = (5 + 10i)/5 = 1 + 2i [1]
<!-- id: vce-spec12-ca-14 -->

Explanation: First mark: multiply by the conjugate 2 + i. Second mark: 1 + 2i. Forgetting that i² = −1 in the numerator leaves the wrong real part.

**A723.** The left side is (3x + y) + (x + 3y)i, so 3x + y = 7 and x + 3y = 5 [1]. Solving gives x = 2 and y = 1 [1]
<!-- id: vce-spec12-ca-15 -->

Explanation: First mark: equate real and imaginary parts to get two equations. Second mark: x = 2, y = 1. Expanding i(x − yi) as xi − y (forgetting −i² = +1) gives the wrong equations.

**A724.** Let (a + bi)² = 5 + 12i, so a² − b² = 5 and 2ab = 12 [1]. Then ab = 6, and a = 3, b = 2 satisfies both [1]. The square roots are ±(3 + 2i) [1]
<!-- id: vce-spec12-ca-16 -->

Explanation: One mark for the two equations from equating parts, one for a = 3, b = 2, and one for both roots ±(3 + 2i). Giving only one root loses the last mark.

**A725.** z² = 4 + 4i + i² = 3 + 4i [1]. z³ = (3 + 4i)(2 + i) = 6 + 3i + 8i + 4i² [1] = 2 + 11i [1]
<!-- id: vce-spec12-ca-17 -->

Explanation: One mark for z² = 3 + 4i, one for expanding z³, and one for 2 + 11i. Treating i² as +1 in either step changes the real part.

**A726.** z · z̄ = (x + yi)(x − yi) = x² − y²i² [1] = x² + y² [1]. So 1/(3 − 4i) = (3 + 4i)/((3 − 4i)(3 + 4i)) = (3 + 4i)/25 [1]
<!-- id: vce-spec12-ca-18 -->

Explanation: One mark each for expanding z · z̄, simplifying to x² + y², and using it to write 1/(3 − 4i) = (3 + 4i)/25. Leaving the answer as (3 + 4i)/25 is fine; splitting it as 3/25 + (4/25)i is also accepted.

**A727.** w̄ = 3 + i, so z + w̄ = 4 + 3i [1]. zw = (1 + 2i)(3 − i) = 3 − i + 6i − 2i² = 5 + 5i [1]. Multiply by the conjugate: (4 + 3i)(5 − 5i)/50 [1] = (35 − 5i)/50 = (7 − i)/10 [1]
<!-- id: vce-spec12-ca-19 -->

Explanation: One mark each for z + w̄ = 4 + 3i, zw = 5 + 5i, multiplying by the conjugate, and the final (7 − i)/10. Using w instead of w̄ in the numerator is the common slip.

**A728.** A. 11 − 10i
<!-- id: vce-spec12-ca-20 -->

Explanation: Expanding gives 8 + 2i − 12i − 3i² = 8 − 10i + 3 = 11 − 10i, using i² = −1. The tempting answer 5 − 10i treats −3i² as −3 instead of +3.

**A729.** A. −2i
<!-- id: vce-spec12-ca-21 -->

Explanation: (1 − i)² = 1 − 2i + i² = 1 − 2i − 1 = −2i. The tempting answer 2 − 2i forgets that i² = −1, so the real parts 1 and i² cancel.

**A730.** D. −3
<!-- id: vce-spec12-ca-22 -->

Explanation: z² = (1 + 2i)² = 1 + 4i + 4i² = −3 + 4i, so the real part is −3. The tempting answer 5 comes from treating i² as +1 when squaring 2i, giving +4 instead of −4.

**A731.** z z̄ = (3 + 2i)(3 − 2i) = 9 + 4 = 13. [1] Hence 1/z = z̄/(z z̄) = (3 − 2i)/13 = 3/13 − (2/13)i. [1]
<!-- id: vce-spec12-ca-23 -->

Explanation: One mark for evaluating z z̄ = 13, and one for dividing the conjugate by 13 to get 3/13 − (2/13)i.

**A732.** Expanding gives (2x + y) + (2y − x)i = 7 + 4i. [1] Equating real and imaginary parts gives 2x + y = 7 and −x + 2y = 4. [1] Solving: from the second equation x = 2y − 4, so 4y − 8 + y = 7, giving y = 3 and x = 2. [1]
<!-- id: vce-spec12-ca-24 -->

Explanation: Marks for expanding and separating real and imaginary parts, for the correct pair of simultaneous equations, and for solving to get x = 2 and y = 3.

**A733.** Let z = x + yi. Then x² − y² + 2xyi = x − yi, so x² − y² = x and 2xy = −y [1]. Hence y(2x + 1) = 0 [1]. If y = 0, then x² = x, so z = 0 or z = 1 [1]. If x = −1/2, then 1/4 − y² = −1/2, so y = ±√3/2 and z = −1/2 ± (√3/2)i [1]
<!-- id: vce-spec12-ca-c1 -->

Explanation: One mark for equating parts, one for y(2x + 1) = 0, one for the real solutions 0 and 1, and one for the pair −½ ± (√3/2)i. Missing the y = 0 case loses a mark.

#### Argand diagram and polar form

**A734.** D. 3π/4
<!-- id: vce-spec12-pf-1 -->

Explanation: The point (−1, 1) is in the second quadrant with reference angle π/4, so Arg = π − π/4 = 3π/4. The value π/4 ignores the quadrant.

**A735.** B. −5π/6
<!-- id: vce-spec12-pf-2 -->

Explanation: The point is in the third quadrant with reference angle π/6, so Arg = −(π − π/6) = −5π/6. The value 5π/6 describes a second-quadrant point.

**A736.** A. 1 + √3 i
<!-- id: vce-spec12-pf-3 -->

Explanation: 2(cos π/3 + i sin π/3) = 2(1/2 + (√3/2)i) = 1 + √3 i. Swapping sine and cosine gives √3 + i.

**A737.** C. 12 cis(π/2)
<!-- id: vce-spec12-pf-4 -->

Explanation: Moduli multiply and arguments add: 4 × 3 = 12 and π/6 + π/3 = π/2. Adding the moduli (7) is the common slip.

**A738.** B. 4 cis(π/6)
<!-- id: vce-spec12-pf-5 -->

Explanation: Divide the moduli and subtract the arguments: 8/2 = 4 and 2π/3 − π/2 = π/6. Adding the arguments gives 7π/6.

**A739.** D. 16
<!-- id: vce-spec12-pf-6 -->

Explanation: 1 + i = √2 cis(π/4), so (1 + i)⁸ = (√2)⁸ cis(2π) = 16. The value 8 multiplies the power by the modulus instead of raising it: (√2)⁸ = 2⁴, not 8.

**A740.** A. −2 + 3i
<!-- id: vce-spec12-pf-7 -->

Explanation: i(3 + 2i) = 3i + 2i² = −2 + 3i, a rotation of z by π/2 anticlockwise. The value 2 − 3i is −iz, a rotation clockwise.

**A741.** C. −2π/3
<!-- id: vce-spec12-pf-8 -->

Explanation: The conjugate reflects z in the real axis, so Arg(z̄) = −2π/3. The value 4π/3 is equivalent but is not in (−π, π].

**A742.** D. a circle with centre (1, −2) and radius 3
<!-- id: vce-spec12-pf-9 -->

Explanation: |z − z₀| = r is a circle with centre z₀ = 1 − 2i, i.e. (1, −2), and radius 3. The centre is not (−1, 2) because the sign is already in the subtraction.

**A743.** B. 4 cis(2π/3)
<!-- id: vce-spec12-pf-10 -->

Explanation: |z| = √(4 + 12) = 4 and the point is in the second quadrant with reference angle π/3, so Arg = 2π/3. The value π/3 ignores the quadrant.

**A744.** C. 3√3 − 3i
<!-- id: vce-spec12-pf-11 -->

Explanation: 6 cos(−π/6) = 3√3 and 6 sin(−π/6) = −3, so z = 3√3 − 3i. Swapping sine and cosine gives 3 − 3√3 i.

**A745.** A. −64
<!-- id: vce-spec12-pf-12 -->

Explanation: √3 − i = 2 cis(−π/6), so the sixth power is 64 cis(−π) = −64. The value 64 treats cis(−π) as 1.

**A746.** |z| = √(25 + 144) = 13 [1]
<!-- id: vce-spec12-pf-13 -->

Explanation: The mark needs √(25 + 144) = 13. Forgetting to square the negative real part doesn't change the answer, but adding the parts directly does.

**A747.** r = √(9 + 9) = 3√2 [1]. The point is in the second quadrant, so θ = 3π/4, giving 3√2 cis(3π/4) [1]
<!-- id: vce-spec12-pf-14 -->

Explanation: First mark: r = 3√2. Second mark: θ = 3π/4 for the second quadrant. Giving −π/4 from tan⁻¹ alone puts the point in the wrong quadrant.

**A748.** 2√3(cos(−π/3) + i sin(−π/3)) = 2√3(1/2 − (√3/2)i) [1] = √3 − 3i [1]
<!-- id: vce-spec12-pf-15 -->

Explanation: First mark: evaluate cos(−π/3) and sin(−π/3). Second mark: √3 − 3i. A sign error in the sine term is the usual slip.

**A749.** zw = 2√2 cis(π/4 − π/2) = 2√2 cis(−π/4) [1]. z/w = (2/√2) cis(π/4 + π/2) = √2 cis(3π/4) [1]. zw = 2√2(√2/2 − (√2/2)i) = 2 − 2i [1]
<!-- id: vce-spec12-pf-16 -->

Explanation: One mark each for zw = 2√2 cis(−π/4), z/w = √2 cis(3π/4), and zw = 2 − 2i. Multiplying arguments instead of adding them is the classic error.

**A750.** 1 − √3 i = 2 cis(−π/3) [1]. (1 − √3 i)⁴ = 16 cis(−4π/3) = 16 cis(2π/3) [1] = −8 + 8√3 i [1]
<!-- id: vce-spec12-pf-17 -->

Explanation: One mark for polar form 2 cis(−π/3), one for raising to the fourth power with a principal argument, and one for −8 + 8√3 i. Leaving the argument as −4π/3 isn't wrong but must be simplified correctly.

**A751.** iz = 4i + 2i² = −2 + 4i [1]. z̄ = 4 − 2i [1]. Multiplying by i rotates z by π/2 anticlockwise about the origin, and the conjugate reflects z in the real axis [1]
<!-- id: vce-spec12-pf-18 -->

Explanation: One mark each for iz = −2 + 4i, z̄ = 4 − 2i, and naming both transformations. Calling the conjugate a rotation is the usual mistake.

**A752.** (a) |z| = 2 and Arg(z) = 2π/3, so z = 2 cis(2π/3) [1][1]. (b) z³ = 8 cis(2π) = 8 [1]. (c) z⁹⁹ = (z³)³³ = 8³³ = 2⁹⁹ [1]
<!-- id: vce-spec12-pf-19 -->

Explanation: Two marks for z = 2 cis(2π/3). One for z³ = 8. One for z⁹⁹ = 8³³ = 2⁹⁹. Expanding (−1 + √3 i)³ by brute force is valid but slow and error-prone.

**A753.** C. 2 cos θ
<!-- id: vce-spec12-pf-20 -->

Explanation: cis θ + cis(−θ) = (cos θ + i sin θ) + (cos θ − i sin θ) = 2 cos θ, since the imaginary parts cancel. The tempting answer 2i sin θ is the difference cis θ − cis(−θ), where the real parts cancel instead.

**A754.** B. 8i
<!-- id: vce-spec12-pf-21 -->

Explanation: By De Moivre's theorem the modulus is 2³ = 8 and the argument is 3 × π/6 = π/2, so the value is 8 cis(π/2) = 8i. The tempting answer −8i uses the argument −π/2, which would come from raising cis(−π/6) to the third power.

**A755.** C. the vertical line x = −1
<!-- id: vce-spec12-pf-22 -->

Explanation: The equation says z is equidistant from the points 2 and −4 on the real axis, so the locus is the perpendicular bisector of the segment joining them: the vertical line through the midpoint −1, that is x = −1. The tempting circle has the correct centre but the locus is a line, not a circle, because the distances are equal rather than fixed.

**A756.** The locus is the perpendicular bisector of the line segment joining the points (2, 1) and (4, −1). [1] The midpoint is (3, 0) and the segment has gradient −1, so the bisector has gradient 1 through (3, 0), giving y = x − 3. [1]
<!-- id: vce-spec12-pf-23 -->

Explanation: One mark for identifying the locus as the perpendicular bisector of the segment joining the two fixed points, and one for finding its equation using the midpoint and the negative reciprocal gradient.

**A757.** Here r = √(1 + 3) = 2, and the point lies in the third quadrant with related angle tan⁻¹(√3) = π/3, so θ = −π + π/3 = −2π/3 and −1 − √3 i = 2 cis(−2π/3). [1] By De Moivre's theorem, (2 cis(−2π/3))⁶ = 2⁶ cis(6 × (−2π/3)) = 64 cis(−4π). [1] Since −4π differs from 0 by 4π, cis(−4π) = 1 and the value is 64. [1]
<!-- id: vce-spec12-pf-24 -->

Explanation: Marks for the modulus 2 and correct third-quadrant argument −2π/3, for applying De Moivre's theorem to get 64 cis(−4π), and for reducing the argument to 0 to obtain 64.

**A758.** 1 + cos θ = 2cos²(θ/2) [1] and sin θ = 2 sin(θ/2)cos(θ/2) [1]. So z = 2cos(θ/2)(cos(θ/2) + i sin(θ/2)) = 2cos(θ/2) cis(θ/2) [1]. Since −π/2 < θ/2 < π/2, cos(θ/2) > 0, so |z| = 2cos(θ/2) and Arg(z) = θ/2 [1]
<!-- id: vce-spec12-pf-c1 -->

Explanation: One mark each for the two half-angle identities, one for factoring to 2cos(θ/2) cis(θ/2), and one for noting cos(θ/2) > 0 so the modulus and argument follow. Omitting the sign check leaves the modulus unjustified.

#### Solving equations over C

**A759.** B. 3 ± 5i
<!-- id: vce-spec12-sq-1 -->

Explanation: Δ = 36 − 136 = −100, so z = (6 ± 10i)/2 = 3 ± 5i. The option −3 ± 5i has the wrong sign for −b/(2a).

**A760.** C. (z − 5i)(z + 5i)
<!-- id: vce-spec12-sq-2 -->

Explanation: (z − 5i)(z + 5i) = z² − 25i² = z² + 25. The factorisation (z − 5)(z + 5) gives z² − 25.

**A761.** A. z² − 6z + 13 = 0
<!-- id: vce-spec12-sq-3 -->

Explanation: The other root is 3 + 2i, with sum 6 and product 9 + 4 = 13, so z² − 6z + 13 = 0. Using 9 − 4 = 5 for the product is the common slip.

**A762.** D. 1
<!-- id: vce-spec12-sq-4 -->

Explanation: The roots are 2 + 3i, 2 − 3i and r, and the sum of roots is 5, so 4 + r = 5 and r = 1. The product of the roots is 13r = 13, which also gives r = 1; 13 is the product, not the root.

**A763.** A. a = 2, b = 5
<!-- id: vce-spec12-sq-5 -->

Explanation: The roots are −1 ± 2i with sum −2 = −a and product 1 + 4 = 5. So a = 2 and b = 5; the value a = −2 forgets that the sum equals −a.

**A764.** C. (−1 ± 3i)/2
<!-- id: vce-spec12-sq-6 -->

Explanation: z = (−2 ± √(4 − 40))/4 = (−2 ± 6i)/4 = (−1 ± 3i)/2. Dividing by 2 instead of 2a = 4 gives −1 ± 3i.

**A765.** D. 9
<!-- id: vce-spec12-sq-7 -->

Explanation: P(3i) = (3i)² + k = −9 + k = 0, so k = 9. The value −9 forgets that i² = −1 already supplies the negative.

**A766.** B. 1, ±2i
<!-- id: vce-spec12-sq-8 -->

Explanation: Factorise by grouping: z²(z − 1) + 4(z − 1) = (z − 1)(z² + 4), so z = 1 or z = ±2i. The real values ±2 would solve z² − 4 = 0.

**A767.** A. 2 ± i√3
<!-- id: vce-spec12-sq-9 -->

Explanation: z = (4 ± √(16 − 28))/2 = (4 ± 2√3 i)/2 = 2 ± i√3. Forgetting to halve the √12 term gives 2 ± 2i√3.

**A768.** C. (2z − 7i)(2z + 7i)
<!-- id: vce-spec12-sq-10 -->

Explanation: (2z − 7i)(2z + 7i) = 4z² − 49i² = 4z² + 49. The other options do not expand to 4z² + 49.

**A769.** B. 4
<!-- id: vce-spec12-sq-11 -->

Explanation: The conjugates −2i and 3 + i must also be roots, giving four roots in all, so the degree is at least 4.

**A770.** D. a = −2, b = 4
<!-- id: vce-spec12-sq-12 -->

Explanation: (1 + i)³ = −2 + 2i, so (−2 + a + b) + (2 + a)i = 0, giving a = −2 and b = 4. Check: z³ − 2z + 4 at 1 + i gives (−2 + 2i) − 2 − 2i + 4 = 0.

**A771.** z² = −49, so z = ±7i [1]
<!-- id: vce-spec12-sq-13 -->

Explanation: The mark needs both roots, ±7i, since −49 = 49i² and every nonzero number has two square roots over the complex numbers. Giving only 7i loses the mark.

**A772.** Discriminant = 4 − 40 = −36 [1]. z = (2 ± 6i)/2 = 1 ± 3i [1]
<!-- id: vce-spec12-sq-14 -->

Explanation: First mark: discriminant −36. Second mark: z = 1 ± 3i. Writing √(−36) = −6 instead of 6i is the usual slip.

**A773.** The other root is 1 − 4i, so the sum is 2 and the product is 1 + 16 = 17 [1]. The equation is z² − 2z + 17 = 0 [1]
<!-- id: vce-spec12-sq-15 -->

Explanation: First mark: the conjugate root 1 − 4i, with sum 2 and product 17. Second mark: z² − 2z + 17 = 0. Using product 1 − 16 = −15 forgets that i² = −1.

**A774.** (2i)³ − 3(2i)² + 4(2i) − 12 = −8i + 12 + 8i − 12 = 0 [1]. By the conjugate root theorem −2i is also a root, so z² + 4 is a factor and the cubic is (z² + 4)(z − 3) [1]. The roots are 2i, −2i and 3 [1]
<!-- id: vce-spec12-sq-16 -->

Explanation: One mark for substituting 2i to show it's a root, one for the factor z² + 4 from the conjugate pair, and one for the third root 3. Skipping the verification loses the first mark.

**A775.** Since (z − 2) is a factor, P(z) = (z − 2)(z² − 2z + 2) [1]. Solve z² − 2z + 2 = 0: z = (2 ± √(−4))/2 [1]. The roots are 2, 1 + i and 1 − i [1]
<!-- id: vce-spec12-sq-17 -->

Explanation: One mark for factorising as (z − 2)(z² − 2z + 2), one for the quadratic formula, and one for all three roots. Stopping at 2 ignores the complex roots.

**A776.** 1 − 2i is also a root, so the quadratic factor is z² − 2z + 5 [1]. The sum of the roots is 3, so the third root is 3 − 2 = 1 [1]. P(z) = (z² − 2z + 5)(z − 1) = z³ − 3z² + 7z − 5, so a = 7 and b = −5 [1]
<!-- id: vce-spec12-sq-18 -->

Explanation: One mark for the quadratic factor z² − 2z + 5, one for the third root 1 from the sum of roots, and one for a = 7, b = −5. Forgetting the conjugate root gives too few roots.

**A777.** z⁴ − 16 = (z² − 4)(z² + 4) [1]. z² − 4 = (z − 2)(z + 2) [1]. z² + 4 = (z − 2i)(z + 2i) [1]. So the solutions are z = 2, −2, 2i, −2i [1]
<!-- id: vce-spec12-sq-19 -->

Explanation: One mark each: difference of squares to (z² − 4)(z² + 4), factorising z² − 4, factorising z² + 4 over C, and listing all four roots. Stopping at the real roots ±2 ignores the complex pair.

**A778.** D. a = −4 and b = 5
<!-- id: vce-spec12-sq-20 -->

Explanation: The other root is 2 + i, so the sum of the roots is 4 = −a and the product is (2 − i)(2 + i) = 5 = b, giving a = −4 and b = 5. The tempting answer a = 4 forgets that the sum of the roots equals −a, not a.

**A779.** B. 3 + i
<!-- id: vce-spec12-sq-21 -->

Explanation: When a polynomial has real coefficients, any non-real root occurs with its conjugate, so 3 + i must also be a root. The tempting answer −3 + i negates the real part as well, but the conjugate only changes the sign of the imaginary part.

**A780.** C. 2, 3i and −3i
<!-- id: vce-spec12-sq-22 -->

Explanation: Factorising by grouping gives (z − 2)(z² + 9) = 0, so z = 2 or z² = −9, giving z = ±3i; the roots are 2, 3i and −3i. The tempting option 2, 3 and −3 solves z² = 9 instead of z² = −9.

**A781.** P(1) = 1 − 3 + 7 − 5 = 0, so z = 1 is a root and z − 1 is a factor. [1] Dividing gives P(z) = (z − 1)(z² − 2z + 5). [1] Solving z² − 2z + 5 = 0 gives z = 1 ± 2i, so the roots are 1, 1 + 2i and 1 − 2i. [1]
<!-- id: vce-spec12-sq-23 -->

Explanation: Marks for verifying P(1) = 0, for the quotient z² − 2z + 5, and for solving the quadratic to get 1 ± 2i.

**A782.** Since the coefficients are real, the conjugate 1 − i is also a root, so (z − 1 − i)(z − 1 + i) = z² − 2z + 2 is a factor. [1] Dividing, P(z) = (z² − 2z + 2)(z − 1), as expanding confirms. [1] Hence the roots are z = 1, z = 1 + i and z = 1 − i. [1]
<!-- id: vce-spec12-sq-24 -->

Explanation: Marks for using conjugates to obtain the quadratic factor, for finding the remaining linear factor z − 1, and for listing all three roots.

**A783.** 1 − 2i is also a root, so z² − 2z + 5 is a factor [1]. Dividing, P(z) = (z² − 2z + 5)(z² − 4z + 5) [1]. Solve z² − 4z + 5 = 0: z = (4 ± √(−4))/2 [1]. The roots are 1 ± 2i and 2 ± i [1]
<!-- id: vce-spec12-sq-c1 -->

Explanation: One mark for the quadratic factor from the conjugate pair, one for the division giving z² − 4z + 5, one for solving it, and one for all four roots. A slip in the long division usually shows up as a non-zero remainder, so check it.

### Graphs of non-linear relations

#### Polynomials and partial fractions

**A784.** B. 4
<!-- id: vce-spec12-pp-1 -->

Explanation: By the remainder theorem the remainder is P(3) = 27 − 36 + 6 + 7 = 4. A common mistake is substituting x = −3, which gives −62, the remainder for division by x + 3.

**A785.** C. 2
<!-- id: vce-spec12-pp-2 -->

Explanation: By the factor theorem P(−2) = 0: −8 + 4k + 2 − 2 = 4k − 8 = 0, so k = 2. Using P(2) = 0 instead gives 4k + 4 = 0 and the wrong value k = −1.

**A786.** A. 19/4
<!-- id: vce-spec12-pp-3 -->

Explanation: 2x − 1 = 0 when x = 1/2, so the remainder is P(1/2) = 2(1/8) − 1/2 + 5 = 1/4 − 1/2 + 5 = 19/4. Substituting x = 1 (giving 6) or x = 2 (giving 19) uses the wrong zero of the divisor.

**A787.** B. x² − x − 6
<!-- id: vce-spec12-pp-4 -->

Explanation: Synthetic division by 1 on the coefficients 1, −2, −5, 6 gives 1, −1, −6 with remainder 0, so the quotient is x² − x − 6. Option A comes from subtracting instead of adding at each step, as if dividing by x + 1.

**A788.** A. 2
<!-- id: vce-spec12-pp-5 -->

Explanation: x = 2 (repeated) and x = −1 are the only real solutions; x² + 4 = 0 has no real solutions. Counting the repeated root twice or treating x² + 4 as giving ±2 leads to the larger answers.

**A789.** C. 12
<!-- id: vce-spec12-pp-6 -->

Explanation: The cubic is 2(x + 1)(x − 2)(x − 3), and its constant term is 2 × 1 × (−2) × (−3) = 12. Forgetting the leading coefficient gives 6; a sign slip on one factor gives −12.

**A790.** B. 5/2
<!-- id: vce-spec12-pp-7 -->

Explanation: For ax³ + bx² + cx + d = 0 the sum of the roots is −b/a = −(−5)/2 = 5/2. Taking b/a without the minus sign gives −5/2; 7/2 is −d/a, the product of the roots.

**A791.** B. −6
<!-- id: vce-spec12-pp-8 -->

Explanation: For a cubic ax³ + bx² + cx + d = 0 the product of the roots is −d/a = −12/2 = −6. Using d/a gives 6; −4 is c/a, the sum of the products of pairs of roots.

**A792.** D. A/(x − 1) + B/(x + 2) + C/(x + 2)²
<!-- id: vce-spec12-pp-9 -->

Explanation: A repeated linear factor (x + 2)² needs a term for each power: B/(x + 2) and C/(x + 2)². Leaving out B/(x + 2), as in option B, is the most common error and makes the constants impossible to find.

**A793.** B. A/(x − 3) + (Bx + C)/(x² + 1)
<!-- id: vce-spec12-pp-10 -->

Explanation: x² + 1 cannot be factorised over R, so its numerator must be a general linear term Bx + C. Option C wrongly factorises x² + 1 as (x + 1)(x − 1), which is x² − 1.

**A794.** C. 1
<!-- id: vce-spec12-pp-11 -->

Explanation: Multiply through: 5 = A(x + 4) + B(x − 1). Put x = 1: 5 = 5A, so A = 1. Forgetting to divide by x + 4 = 5 at x = 1 gives A = 5.

**A795.** A. −1
<!-- id: vce-spec12-pp-12 -->

Explanation: Multiply through: x + 7 = 2(x + 3) + B(x − 1). Put x = −3: 4 = −4B, so B = −1. Dropping the sign of x − 1 = −4 gives B = 1.

**A796.** B. 2
<!-- id: vce-spec12-pp-13 -->

Explanation: The numerator and denominator both have degree 2, so divide first: (2x² + 3) ÷ (x² − x − 2) has quotient 2 and remainder 2x + 7. The quotient is a constant, not 2x, because the degrees are equal.

**A797.** D. x − 2
<!-- id: vce-spec12-pp-14 -->

Explanation: P(2) = 8 − 14 + 6 = 0, so x − 2 is a factor. P(−1) = P(3) = P(−2) = 12, so none of the other options are factors. Confusing the sign (testing x = −2 for x − 2) is the usual slip.

**A798.** C. 2/3
<!-- id: vce-spec12-pp-15 -->

Explanation: A rational root p/q in lowest terms must have p dividing the constant term 3 and q dividing the leading coefficient 2, so the candidates are ±1, ±3, ±1/2, ±3/2. 2/3 has the roles of 2 and 3 reversed.

**A799.** A. 5
<!-- id: vce-spec12-pp-16 -->

Explanation: P(x) = (x² − 4)Q(x) + 3x − 1, and x² − 4 = 0 at x = 2, so P(2) = 3(2) − 1 = 5. Substituting x = −2 gives −7, the remainder for division by x + 2.

**A800.** B. b = −3, c = 4
<!-- id: vce-spec12-pp-17 -->

Explanation: Expanding gives x³ + (b − 1)x² + (c − b)x − c. Equating coefficients: b − 1 = −4 so b = −3, and −c = −4 so c = 4 (check: c − b = 7). Equating b itself to −4 or −5 skips the −1 from the expansion.

**A801.** C. has a stationary point of inflection on the x-axis
<!-- id: vce-spec12-pp-18 -->

Explanation: x + 2 is a factor of odd multiplicity 3, so the graph crosses the axis there, flattening out to a stationary point of inflection. A factor of multiplicity 2, like (x − 1)², is the one that touches and turns.

**A802.** A. 3 and at most 1
<!-- id: vce-spec12-pp-19 -->

Explanation: The quotient has degree 5 − 2 = 3, and the remainder must have degree less than the divisor's degree 2, so at most 1. Adding the degrees (to get 7) confuses division with multiplication.

**A803.** B. 99/100
<!-- id: vce-spec12-pp-20 -->

Explanation: The sum telescopes: (1 − 1/2) + (1/2 − 1/3) + … + (1/99 − 1/100) = 1 − 1/100 = 99/100. Writing the last term as 1/101 (option C) uses one term too many.

**A804.** D. 2/(x − 2) + 1/(x + 1)
<!-- id: vce-spec12-pp-21 -->

Explanation: 3x = A(x + 1) + B(x − 2). x = 2: 6 = 3A, so A = 2. x = −1: −3 = −3B, so B = 1. Swapping which factor each constant belongs to gives option A.

**A805.** B. 3
<!-- id: vce-spec12-pp-22 -->

Explanation: x + 5 = A(x + 2) + B. Equating x coefficients gives A = 1; putting x = −2 gives B = 3. Taking B as the constant term 5 ignores the 2A from A(x + 2).

**A806.** C. 2/(x + 1) + 1/(x² + 1)
<!-- id: vce-spec12-pp-23 -->

Explanation: At x = −1: A = (2 − 1 + 3)/2 = 2. Then 2x² + x + 3 − 2(x² + 1) = x + 1 = (Bx + C)(x + 1), so B = 0 and C = 1. A common mistake is assuming B must be non-zero and forcing an x term into the numerator.

**A807.** D. x³ + x² + x + 1
<!-- id: vce-spec12-pp-24 -->

Explanation: Synthetic division by 1 on the coefficients 1, 0, 0, 0, −1 gives 1, 1, 1, 1 with remainder 0. Leaving out the zero coefficients of x³, x² and x is what produces answers like x³ + 1.

**A808.** C. 4
<!-- id: vce-spec12-pp-25 -->

Explanation: The remainder is P(−1) = (−1)⁵⁰ + 3 = 1 + 3 = 4, since an even power of −1 is 1. Treating (−1)⁵⁰ as −1 gives 2.

**A809.** D. a = 1, b = −5
<!-- id: vce-spec12-pp-26 -->

Explanation: Expand: x² + (4 + a)x + (4 + 2a + b). Equating coefficients: 4 + a = 5 so a = 1, and 4 + 2 + b = 1 so b = −5. Forgetting the 2a term gives b = −3, and sign slips give option A.

**A810.** D. 1
<!-- id: vce-spec12-pp-27 -->

Explanation: α + β + γ = 3 and αβ + βγ + γα = 4, so α² + β² + γ² = (α + β + γ)² − 2(αβ + βγ + γα) = 9 − 8 = 1. Adding 2 × 4 instead of subtracting gives 17.

**A811.** B. 2.095
<!-- id: vce-spec12-pp-28 -->

Explanation: CAS solve gives x = 2.09455…, which rounds to 2.095. The other two solutions are non-real. Truncating instead of rounding gives 2.094.

**A812.** B. 3
<!-- id: vce-spec12-pp-29 -->

Explanation: Graphing or solving with CAS gives real solutions x ≈ −1.570, −0.833 and 1.657; the other two are non-real. A quintic has five complex roots counted with multiplicity, but not all need be real.

**A813.** A. x + 1/(2(x − 1)) + 1/(2(x + 1))
<!-- id: vce-spec12-pp-30 -->

Explanation: Divide first: x³ = x(x² − 1) + x, so x³/(x² − 1) = x + x/(x² − 1). Then x = A(x + 1) + B(x − 1) gives A = B = 1/2. Option C forgets the quotient x from the division.

**A814.** Synthetic division by −2 on 2, 3, −4, 5 gives 2, −1, −2 with remainder 9. [1] Quotient 2x² − x − 2, remainder 9 (check: P(−2) = −16 + 12 + 8 + 5 = 9). [1]
<!-- id: vce-spec12-pp-31 -->

Explanation: Common mistake: dividing by +2 instead of −2 in synthetic division, since x + 2 = 0 when x = −2.

**A815.** Remainder = P(2) = 16 − 24 + 4 − 1 = −5 [1]
<!-- id: vce-spec12-pp-32 -->

Explanation: Common mistake: substituting x = −2, which gives the remainder for division by x + 2.

**A816.** P(−1) = −1 + 2 + 5 − 6 = 0, so x + 1 is a factor. [1] Dividing gives x³ + 2x² − 5x − 6 = (x + 1)(x² + x − 6). [1] = (x + 1)(x − 2)(x + 3). [1]
<!-- id: vce-spec12-pp-33 -->

Explanation: Common mistake: stopping at (x + 1)(x² + x − 6) without factorising the quadratic.

**A817.** P(1) = 0: 1 + a + b − 6 = 0, so a + b = 5. P(−2) = 0: −8 + 4a − 2b − 6 = 0, so 2a − b = 7. [1] Adding: 3a = 12, so a = 4 and b = 1. [1] The constant term −6 = (−1)(2)(c) gives c = 3, so the third factor is x + 3. [1]
<!-- id: vce-spec12-pp-34 -->

Explanation: Common mistake: using P(2) = 0 for the factor x + 2.

**A818.** P(2) = 8 + 4k − 6 + 1 = 4k + 3 = 5, so k = 1/2 [2]
<!-- id: vce-spec12-pp-35 -->

Explanation: Common mistake: setting P(2) = 0, which is the condition for a factor, not for a remainder of 5.

**A819.** P(3) = 54 − 27 − 33 + 6 = 0, so x − 3 is a factor. [1] 2x³ − 3x² − 11x + 6 = (x − 3)(2x² + 3x − 2) = (x − 3)(2x − 1)(x + 2). [1] x = 3, x = 1/2 or x = −2. [1]
<!-- id: vce-spec12-pp-36 -->

Explanation: Common mistake: only testing integer candidates and missing that the quadratic factor gives the fractional root x = 1/2.

**A820.** 4x + 5 = A(x − 1) + B(x + 2). x = −2: −3 = −3A, so A = 1; x = 1: 9 = 3B, so B = 3. [1] (4x + 5)/((x + 2)(x − 1)) = 1/(x + 2) + 3/(x − 1). [1]
<!-- id: vce-spec12-pp-37 -->

Explanation: Common mistake: pairing each constant with the wrong denominator after using the cover-up rule.

**A821.** Form: A/x + B/(x − 1) + C/(x − 1)², so x² + 1 = A(x − 1)² + Bx(x − 1) + Cx. [1] x = 0: A = 1. x = 1: C = 2. Coefficient of x²: A + B = 1, so B = 0. [1] (x² + 1)/(x(x − 1)²) = 1/x + 2/(x − 1)². [1]
<!-- id: vce-spec12-pp-38 -->

Explanation: Common mistake: leaving out the B/(x − 1) term from the form. Here B happens to be 0, but it must be included before solving.

**A822.** Form: A/(x − 1) + (Bx + C)/(x² + 1). x = 1: 4 = 2A, so A = 2. [1] 3x² − x + 2 − 2(x² + 1) = x² − x = x(x − 1), so Bx + C = x: B = 1, C = 0. [1] (3x² − x + 2)/((x − 1)(x² + 1)) = 2/(x − 1) + x/(x² + 1). [1]
<!-- id: vce-spec12-pp-39 -->

Explanation: Common mistake: using B/(x² + 1) with a constant numerator, which cannot produce the required x term.

**A823.** Degrees are equal, so divide: 2x² − x + 3 = 2(x² − 1) + (5 − x), giving 2 + (5 − x)/(x² − 1). [1] 5 − x = A(x + 1) + B(x − 1): x = 1 gives A = 2, x = −1 gives B = −3. [1] (2x² − x + 3)/(x² − 1) = 2 + 2/(x − 1) − 3/(x + 1). [1]
<!-- id: vce-spec12-pp-40 -->

Explanation: Common mistake: decomposing straight away without dividing first, which leaves no way to match the x² terms.

**A824.** 1/α + 1/β + 1/γ = (αβ + βγ + γα)/(αβγ) = 1/(−6) = −1/6 [2]
<!-- id: vce-spec12-pp-41 -->

Explanation: Common mistake: taking the product of the roots as d/a = 6 instead of −d/a = −6.

**A825.** P(x) = 2(x − 1/2)(x + 1)(x − 3) = (2x − 1)(x² − 2x − 3). [1] = 2x³ − 5x² − 4x + 3. [1]
<!-- id: vce-spec12-pp-42 -->

Explanation: Common mistake: writing the factor for the root 1/2 as (2x + 1), which has root −1/2.

**A826.** The divisor has degree 2, so P(x) = (x − 1)(x + 3)Q(x) + ax + b. [1] P(1) = a + b = 4 and P(−3) = −3a + b = −8. [1] So a = 3, b = 1 and the remainder is 3x + 1. [1]
<!-- id: vce-spec12-pp-43 -->

Explanation: Common mistake: assuming the remainder is a constant; a degree 2 divisor leaves a remainder of degree at most 1.

**A827.** Let P(x) = xⁿ − aⁿ. Then P(a) = aⁿ − aⁿ = 0. [1] By the factor theorem, x − a is a factor of P(x) for every positive integer n. [1]
<!-- id: vce-spec12-pp-44 -->

Explanation: Common mistake: checking a few values of n instead of using the factor theorem for general n.

**A828.** x² + x − 2 = (x − 1)(x + 2), so P(1) = 0 and P(−2) = 0. [1] P(1) = a + b − 2 = 0 and P(−2) = 16 − 8a + 4b + 10 + 2 = 0, so −2a + b = −7. [1] a = 3, b = −1 (check: (x² + x − 2)(x² + 2x − 1) = x⁴ + 3x³ − x² − 5x + 2). [1]
<!-- id: vce-spec12-pp-45 -->

Explanation: Common mistake: using P(−1) = 0 and P(2) = 0 from the factors' constant terms, which have the wrong signs.

**A829.** Write the dividend as x⁴ + 0x³ + 2x² − 3x + 1. First term x²: subtracting x²(x² + x − 1) leaves −x³ + 3x² − 3x + 1. [1] Next term −x: subtracting −x(x² + x − 1) leaves 4x² − 4x + 1. Next term 4: subtracting 4(x² + x − 1) leaves −8x + 5. [1] Quotient x² − x + 4, remainder 5 − 8x. [1]
<!-- id: vce-spec12-pp-46 -->

Explanation: Common mistake: leaving out the 0x³ place holder in the dividend, which misaligns the columns of the long division.

**A830.** x² + 2x + 3 = A(x − 1)(x + 1) + Bx(x + 1) + Cx(x − 1). [1] x = 0: 3 = −A, so A = −3. x = 1: 6 = 2B, so B = 3. x = −1: 2 = 2C, so C = 1. [1] (x² + 2x + 3)/(x(x − 1)(x + 1)) = −3/x + 3/(x − 1) + 1/(x + 1). [1]
<!-- id: vce-spec12-pp-47 -->

Explanation: Common mistake: losing the sign of (x − 1)(x + 1) = −1 at x = 0, giving A = 3. Checking A + B + C = 1 (the x² coefficient) catches this.

**A831.** 1/k − 1/(k + 2) = (k + 2 − k)/(k(k + 2)) = 2/(k(k + 2)). [1] Summing, the terms telescope: (1 − 1/3) + (1/2 − 1/4) + (1/3 − 1/5) + … + (1/n − 1/(n + 2)). [1] Only 1 + 1/2 and −1/(n + 1) − 1/(n + 2) survive, so the sum is 3/2 − 1/(n + 1) − 1/(n + 2). [1] As n → ∞ the sum tends to 3/2. [1]
<!-- id: vce-spec12-pp-48 -->

Explanation: Common mistake: assuming only the first and last terms survive, as for 1/(k(k + 1)); with a gap of 2, two terms survive at each end.

**A832.** CAS solve gives three real solutions. [1] x ≈ −1.35, x ≈ 1.28 or x ≈ 4.07. [1]
<!-- id: vce-spec12-pp-49 -->

Explanation: Common mistake: assuming the cubic factorises over the rationals; none of ±1, ±7 is a root, so a numerical method is needed.

**A833.** P(x) = (x − 1)(x − 2)(x + 3)(x − d) and its constant term is (−1)(−2)(3)(−d) = −6d = 12, so d = −2 and the fourth factor is x + 2. [1] CAS expand: (x² − 3x + 2)(x² + 5x + 6) = x⁴ + 2x³ − 7x² − 8x + 12. [1] a = 2, b = −7, c = −8. [1]
<!-- id: vce-spec12-pp-50 -->

Explanation: Common mistake: forgetting the sign of the constant term when matching (−1)(−2)(3)(−d) to 12, giving the factor x − 2 twice.

**A834.** Remainder = P(2) = (4 − 3)⁵ + 2 = 1 + 2 = 3 [2]
<!-- id: vce-spec12-pp-51 -->

Explanation: Common mistake: trying to expand (2x − 3)⁵ before dividing; the remainder theorem only needs P(2).

**A835.** Candidates p/q have p dividing 4 and q dividing 3: ±1, ±2, ±4, ±1/3, ±2/3, ±4/3. [1] P(2) = 24 − 4 − 24 + 4 = 0, and 3x³ − x² − 12x + 4 = (x − 2)(3x² + 5x − 2) = (x − 2)(3x − 1)(x + 2). [1] The rational roots are x = 2, x = −2 and x = 1/3. [1]
<!-- id: vce-spec12-pp-52 -->

Explanation: Common mistake: listing only the integer divisors of 4 as candidates and so missing the root 1/3.

**A836.** P(1) = 1 + a + b + 3 = 5, so a + b = 1. [1] P(−2) = −8 + 4a − 2b + 3 = −13, so 2a − b = −4. [1] Adding: 3a = −3, so a = −1 and b = 2. [1]
<!-- id: vce-spec12-pp-53 -->

Explanation: Common mistake: setting P(1) and P(−2) equal to 0, which treats the divisors as factors.

**A837.** Form: A/(x + 1) + B/(x + 1)² + C/(x − 2), so 2x² − 3x + 7 = A(x + 1)(x − 2) + B(x − 2) + C(x + 1)². [1] x = 2: 9 = 9C, so C = 1. x = −1: 12 = −3B, so B = −4. [1] Coefficient of x²: A + C = 2, so A = 1. [1] (2x² − 3x + 7)/((x + 1)²(x − 2)) = 1/(x + 1) − 4/(x + 1)² + 1/(x − 2). [1]
<!-- id: vce-spec12-pp-54 -->

Explanation: Common mistake: writing the repeated-factor term as (Bx + C)/(x + 1)², or leaving out A/(x + 1).

**A838.** Factorising a cubic with the factor theorem
<!-- id: vce-spec12-pp-m1 -->
*Multi-part question · 5 marks*

**a.** \(P(1) = 0\), so \(x - 1\) is a factor. *(1 mark)*

1. \(P(1) = 1 - 3 - 6 + 8 = 0\), so by the factor theorem \(x - 1\) is a factor. *(1 mark)*

Common mistake: Stating that \(x - 1\) is a factor without showing the value of \(P(1)\).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**b.** \(P(x) = (x - 1)(x - 4)(x + 2)\) *(2 marks)*

1. Divide by \(x - 1\): \(P(x) = (x - 1)(x^2 - 2x - 8)\). *(1 mark)*
2. \(x^2 - 2x - 8 = (x - 4)(x + 2)\), so \(P(x) = (x - 1)(x - 4)(x + 2)\). *(1 mark)*

Common mistake: Making a sign error in the division, giving the quotient \(x^2 + 2x - 8\).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**c.** \(x = -2\), \(x = 1\) or \(x = 4\) *(1 mark)*

1. Each factor gives a solution: \(x = 1\), \(x = 4\) or \(x = -2\). *(1 mark)*

Common mistake: Writing the solutions with the signs of the factors, such as \(x = -4\) and \(x = 2\).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**d.** \(10\) *(1 mark)*

1. By the remainder theorem the remainder is \(P(-1) = -1 - 3 + 6 + 8 = 10\). *(1 mark)*

Common mistake: Evaluating \(P(1)\) instead of \(P(-1)\).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**A839.** Partial fractions with an irreducible quadratic
<!-- id: vce-spec12-pp-m2 -->
*Multi-part question · 4 marks*

**a.** \(x^2 + 2\) has no real factors, so its numerator must be a general linear expression \(Bx + C\). *(1 mark)*

1. \(x^2 + 2 > 0\) for all real \(x\), so it is irreducible over \(R\) and needs a numerator of degree one less than itself, \(Bx + C\); the linear factor \(x - 1\) needs a constant \(A\). *(1 mark)*

Common mistake: Giving \(x^2 + 2\) a constant numerator only.

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**b.** \(A = 2\) *(1 mark)*

1. \(x^2 + 7x - 2 = A(x^2 + 2) + (Bx + C)(x - 1)\). Put \(x = 1\): \(6 = 3A\), so \(A = 2\). *(1 mark)*

Common mistake: Forgetting to divide by \(x^2 + 2 = 3\) at \(x = 1\).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**c.** \(B = -1\), \(C = 6\); \(f(x) = \dfrac{2}{x - 1} + \dfrac{6 - x}{x^2 + 2}\) *(2 marks)*

1. \(x^2 + 7x - 2 - 2(x^2 + 2) = -x^2 + 7x - 6 = -(x - 1)(x - 6)\), so \((Bx + C)(x - 1) = (6 - x)(x - 1)\). *(1 mark)*
2. \(B = -1\) and \(C = 6\), so \(f(x) = \dfrac{2}{x - 1} + \dfrac{6 - x}{x^2 + 2}\). *(1 mark)*

Common mistake: Equating only the \(x^2\) coefficients, which gives \(B\) but not \(C\).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**A840.** A box modelled by a cubic
<!-- id: vce-spec12-pp-m3 -->
*Multi-part question · 5 marks*

**a.** \(V(x) = 4x^3 - 64x^2 + 240x\) *(1 mark)*

1. \((20 - 2x)(12 - 2x) = 240 - 64x + 4x^2\), so \(V(x) = 4x^3 - 64x^2 + 240x\). *(1 mark)*

Common mistake: Expanding \((20 - 2x)(12 - 2x)\) as \(240 + 4x^2\) without the middle term.

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**b.** \(256\): the volume when \(x = 2\) is 256 cm\(^3\) *(1 mark)*

1. Remainder \(= V(2) = 2 \times 16 \times 8 = 256\), the volume in cm\(^3\) when 2 cm squares are cut. *(1 mark)*

Common mistake: Doing long division and stopping at the quotient.

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**c.** \(x \approx 1.17\) or \(x \approx 3.90\) *(2 marks)*

1. CAS solve \(4x^3 - 64x^2 + 240x = 200\) gives \(x \approx 1.174, 3.898, 10.928\). *(1 mark)*
2. Only \(0 < x < 6\) is allowed, so \(x \approx 1.17\) or \(x \approx 3.90\). *(1 mark)*

Common mistake: Keeping \(x \approx 10.93\), which is outside the domain (the card is only 12 cm wide).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**d.** Maximum about 262.68 cm\(^3\) at \(x \approx 2.43\) *(1 mark)*

1. CAS maximum of \(V\) on \(0 < x < 6\) occurs at \(x = \dfrac{16 - 2\sqrt{19}}{3} \approx 2.43\), with \(V \approx 262.68\) cm\(^3\). *(1 mark)*

Common mistake: Using the other stationary point, \(x \approx 8.24\), which is outside the domain and is a local minimum, or giving \(x\) instead of the volume.

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**A841.** Remainders, factors and partial fractions
<!-- id: vce-spec12-pp-m4 -->
*Multi-part question · 8 marks*

**a.** \(a = 3\), \(b = -5\) *(3 marks)*

1. \(P(1) = 2 + a + b - 6 = -6\), so \(a + b = -2\). *(1 mark)*
2. \(P(-2) = -16 + 4a - 2b - 6 = 0\), so \(2a - b = 11\). *(1 mark)*
3. Adding: \(3a = 9\), so \(a = 3\) and \(b = -5\). *(1 mark)*

Common mistake: Setting \(P(1) = 0\) as well, which treats \(x - 1\) as a factor.

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**b.** \(P(x) = (x + 2)(x + 1)(2x - 3)\) *(2 marks)*

1. Divide by \(x + 2\): \(2x^3 + 3x^2 - 5x - 6 = (x + 2)(2x^2 - x - 3)\). *(1 mark)*
2. \(2x^2 - x - 3 = (2x - 3)(x + 1)\), so \(P(x) = (x + 2)(x + 1)(2x - 3)\). *(1 mark)*

Common mistake: Factorising \(2x^2 - x - 3\) as \((2x + 3)(x - 1)\), which expands to \(2x^2 + x - 3\).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**c.** \(\dfrac{1}{x + 1} + \dfrac{2}{x + 2} + \dfrac{3}{2x - 3}\) *(3 marks)*

1. \(9x^2 + 8x - 6 = A(x + 2)(2x - 3) + B(x + 1)(2x - 3) + C(x + 1)(x + 2)\). *(1 mark)*
2. \(x = -1\): \(-5 = -5A\), so \(A = 1\). \(x = -2\): \(14 = 7B\), so \(B = 2\). *(1 mark)*
3. \(x = \dfrac{3}{2}\): \(\dfrac{63}{4} = \dfrac{21}{4}C\), so \(C = 3\). *(1 mark)*

Common mistake: Writing the factor \(2x - 3\) as \(x - \dfrac{3}{2}\) and forgetting the factor of 2 when finding \(C\).

Topic: Polynomials and partial fractions (vce-spec12-polynomials-and-partial-fractions)

**A842.** The remainder has degree at most 2: P(x) = (x − 1)(x − 2)(x − 3)Q(x) + ax² + bx + c. [1] So a + b + c = 2, 4a + 2b + c = 3 and 9a + 3b + c = 6. [1] Subtracting: 3a + b = 1 and 5a + b = 3, so a = 1, b = −2, c = 3. [1] The remainder is x² − 2x + 3. [1]
<!-- id: vce-spec12-pp-c1 -->

Explanation: Common mistake: taking the remainder as a constant or linear expression, which cannot match three conditions in general.

**A843.** Let the roots be 3 − d, 3 and 3 + d, since their sum is 9 and so the middle root is 3. [1] Product: 3(9 − d²) = 15, so d² = 4 and d = ±2. [1] The roots are 1, 3 and 5. [1] b = 1 × 3 + 3 × 5 + 1 × 5 = 23. [1]
<!-- id: vce-spec12-pp-c2 -->

Explanation: Common mistake: writing the roots as a, a + d, a + 2d, which gives two unknowns in every equation instead of using the symmetric form 3 − d, 3, 3 + d.

#### Inequalities and absolute value

**A844.** B. x < −2
<!-- id: vce-spec12-ia-1 -->

Explanation: −3x > 6, and dividing by −3 reverses the inequality: x < −2. Forgetting to reverse the sign gives x > −2.

**A845.** A. 2 < x < 3
<!-- id: vce-spec12-ia-2 -->

Explanation: (x − 2)(x − 3) < 0, and an upright parabola is below the axis between its roots, so 2 < x < 3. Option B is where the quadratic is positive.

**A846.** C. x ≤ −3 or x ≥ 3
<!-- id: vce-spec12-ia-3 -->

Explanation: x² − 9 = (x − 3)(x + 3) ≥ 0 outside the roots: x ≤ −3 or x ≥ 3. Taking the square root of both sides gives only x ≥ 3 and loses the negative values.

**A847.** B. 1 < x < 7
<!-- id: vce-spec12-ia-4 -->

Explanation: |x − 4| < 3 means x is within 3 of 4: −3 < x − 4 < 3, so 1 < x < 7. Option D is the solution of |x − 4| > 3.

**A848.** D. x ≤ −3 or x ≥ 2
<!-- id: vce-spec12-ia-5 -->

Explanation: 2x + 1 ≥ 5 gives x ≥ 2, and 2x + 1 ≤ −5 gives x ≤ −3. Option A is the solution of |2x + 1| ≤ 5; option B drops the negative case.

**A849.** A. x = −2 or x = 8
<!-- id: vce-spec12-ia-6 -->

Explanation: 3 − x = 5 gives x = −2, and 3 − x = −5 gives x = 8. Each case of an absolute value equation can give a solution, so check both.

**A850.** C. −1 < x < 2 or x > 4
<!-- id: vce-spec12-ia-7 -->

Explanation: A positive cubic is positive to the right of its largest root and changes sign at each single root: positive for x > 4, negative on (2, 4), positive on (−1, 2), negative for x < −1. Option B is where the cubic is negative.

**A851.** B. x ≤ −1 or x = 3
<!-- id: vce-spec12-ia-8 -->

Explanation: (x − 3)² ≥ 0, so the product is ≤ 0 when x + 1 ≤ 0, or when (x − 3)² = 0. The repeated root x = 3 is an isolated solution that is easy to miss.

**A852.** A. x < −2 or x > 1
<!-- id: vce-spec12-ia-9 -->

Explanation: The quotient is positive when numerator and denominator have the same sign: both positive (x > 1) or both negative (x < −2). Multiplying through by x + 2 without considering its sign gives only x > 1.

**A853.** C. x < 0 or x > 1/2
<!-- id: vce-spec12-ia-10 -->

Explanation: 1/x − 2 = (1 − 2x)/x < 0, which holds for x < 0 or x > 1/2. Multiplying both sides by x assumes x > 0 and loses every negative x.

**A854.** B. (−2, 5]
<!-- id: vce-spec12-ia-11 -->

Explanation: A round bracket excludes an endpoint and a square bracket includes it, so −2 < x ≤ 5 is (−2, 5]. Option A has the brackets swapped.

**A855.** C. [−3, 1]
<!-- id: vce-spec12-ia-12 -->

Explanation: −2 ≤ x + 1 ≤ 2 gives −3 ≤ x ≤ 1, with both endpoints included: [−3, 1]. Option A shifts the wrong way, as if solving |x − 1| ≤ 2.

**A856.** A. x ≥ 2
<!-- id: vce-spec12-ia-13 -->

Explanation: |a| = a exactly when a ≥ 0, so x − 2 ≥ 0, that is, x ≥ 2. For x < 2, |x − 2| = 2 − x instead.

**A857.** B. (0, 4)
<!-- id: vce-spec12-ia-14 -->

Explanation: The part of y = x² − 4 between x = −2 and x = 2 is reflected above the axis, so its minimum (0, −4) becomes a local maximum (0, 4). The points (±2, 0) are sharp minimum points, not maxima.

**A858.** C. 4
<!-- id: vce-spec12-ia-15 -->

Explanation: x² − 4 = 3 gives x = ±√7, and x² − 4 = −3 gives x = ±1: four solutions. Ignoring the negative case gives only 2.

**A859.** B. 3
<!-- id: vce-spec12-ia-16 -->

Explanation: x² − 4 = 4 gives x = ±2√2, and x² − 4 = −4 gives x = 0 only. The line y = 4 touches the local maximum (0, 4), so there are 3 solutions, not 4.

**A860.** C. all real x
<!-- id: vce-spec12-ia-17 -->

Explanation: x² + 2x + 5 = (x + 1)² + 4 ≥ 4 > 0; equivalently the discriminant 4 − 20 is negative and the leading coefficient is positive. Option B confuses the axis of symmetry with a boundary.

**A861.** B. −6 < k < 6
<!-- id: vce-spec12-ia-18 -->

Explanation: An upright parabola is always positive when it has no real roots: k² − 36 < 0, so −6 < k < 6. Option C is the condition for two real roots.

**A862.** D. 4
<!-- id: vce-spec12-ia-19 -->

Explanation: |x − 1| + |x + 3| is the sum of the distances from x to 1 and to −3, which is smallest (equal to 4) for any x between −3 and 1. It cannot be 0, since x cannot be at both points.

**A863.** A. x = 1
<!-- id: vce-spec12-ia-20 -->

Explanation: x is equidistant from −1 and 3, so x is the midpoint 1. Algebraically, squaring gives 2x + 1 = −6x + 9, so x = 1. Option B lists the points themselves.

**A864.** C. −5 < x ≤ −2 or 2 ≤ x < 5
<!-- id: vce-spec12-ia-21 -->

Explanation: |x| < 5 gives −5 < x < 5 and |x| ≥ 2 gives x ≤ −2 or x ≥ 2. The overlap has two pieces. Option A keeps only the positive piece.

**A865.** A. a² > b²
<!-- id: vce-spec12-ia-22 -->

Explanation: For negative numbers, the one further from 0 has the larger square: for example a = −3, b = −2 gives 9 > 4. Multiplying a < b by −1 reverses it to −a > −b, and 1/a > 1/b, so C and D are false.

**A866.** B. (3, 0)
<!-- id: vce-spec12-ia-23 -->

Explanation: The vertex is where 2x − 6 = 0, so x = 3 and the point is (3, 0). (0, 6) is the y-intercept, not the vertex.

**A867.** B. 4
<!-- id: vce-spec12-ia-24 -->

Explanation: x² = |x|², so |x|² − 4|x| + 3 = (|x| − 1)(|x| − 3) = 0 gives |x| = 1 or 3, that is, x = ±1, ±3: four intercepts. The graph is the right half of y = x² − 4x + 3 reflected in the y-axis.

**A868.** D. x < 1 or x ≥ 5
<!-- id: vce-spec12-ia-25 -->

Explanation: (x + 3)/(x − 1) − 2 = (5 − x)/(x − 1) ≤ 0, which holds for x < 1 or x ≥ 5. x = 1 is excluded because the expression is undefined there (option C includes it).

**A869.** A. |a + b| ≤ |a| + |b|
<!-- id: vce-spec12-ia-26 -->

Explanation: This is the triangle inequality, with equality exactly when a and b have the same sign (or one is 0). a = 1, b = −1 is a counterexample to options B and C.

**A870.** B. −2 < x < 0 or x > 2
<!-- id: vce-spec12-ia-27 -->

Explanation: x³ − 4x = x(x − 2)(x + 2) > 0 for −2 < x < 0 or x > 2. Dividing both sides by x (option A or D) assumes x > 0 and loses the interval (−2, 0).

**A871.** B. −1.53 < x < −0.35 or x > 1.88
<!-- id: vce-spec12-ia-28 -->

Explanation: CAS gives the roots x ≈ −1.532, −0.347 and 1.879. A positive cubic is positive on (−1.53, −0.35) and for x > 1.88. Option C is where the cubic is negative.

**A872.** C. 0 < x < 1 or x > 4.26
<!-- id: vce-spec12-ia-29 -->

Explanation: CAS shows the graphs meet at x = 0, x = 1 and x ≈ 4.257. 2ˣ is above x² + 1 between 0 and 1 (for example 2^0.5 ≈ 1.41 > 1.25) and again after 4.26. Option A misses the small interval (0, 1).

**A873.** D. 0 < x < 1
<!-- id: vce-spec12-ia-30 -->

Explanation: x² − x = x(x − 1) < 0 for 0 < x < 1. Dividing by x to get x < 1 assumes x > 0 and wrongly includes negative x, where x² > x.

**A874.** −15 ≤ 5x, so x ≥ −3. [1]
<!-- id: vce-spec12-ia-31 -->

Explanation: Common mistake: moving terms so that a negative coefficient of x is divided through without reversing the inequality, giving x ≤ −3.

**A875.** (2x − 3)(x + 2) ≥ 0, with roots x = 3/2 and x = −2. [1] The parabola is upright, so x ≤ −2 or x ≥ 3/2. [1]
<!-- id: vce-spec12-ia-32 -->

Explanation: Common mistake: giving the interval between the roots, which is where the quadratic is negative.

**A876.** −7 ≤ 3x − 2 ≤ 7, so −5 ≤ 3x ≤ 9. [1] −5/3 ≤ x ≤ 3. [1]
<!-- id: vce-spec12-ia-33 -->

Explanation: Common mistake: solving only 3x − 2 ≤ 7 and giving x ≤ 3.

**A877.** If x ≥ −2: x + 2 = 2x − 1, so x = 3, which satisfies x ≥ −2. [1] If x < −2: −x − 2 = 2x − 1, so x = −1/3, which does not satisfy x < −2 and is rejected. [1] x = 3 (check: |5| = 5). [1]
<!-- id: vce-spec12-ia-34 -->

Explanation: Common mistake: keeping x = −1/3 without checking it; at x = −1/3 the right side 2x − 1 is negative, so it cannot equal an absolute value.

**A878.** 3/(x − 1) − 1 = (4 − x)/(x − 1) ≥ 0. [1] The critical values are x = 4 (numerator zero) and x = 1 (excluded). [1] A sign diagram gives 1 < x ≤ 4. [1]
<!-- id: vce-spec12-ia-35 -->

Explanation: Common mistake: multiplying both sides by x − 1, which reverses the inequality when x < 1.

**A879.** P(1) = 0, and x³ + x² − 10x + 8 = (x − 1)(x² + 2x − 8) = (x − 1)(x − 2)(x + 4). [1] Roots −4, 1, 2; a positive cubic is negative to the left of the smallest root and between the middle and largest roots. [1] x < −4 or 1 < x < 2. [1]
<!-- id: vce-spec12-ia-36 -->

Explanation: Common mistake: giving −4 < x < 1, the interval where the cubic is positive.

**A880.** 2x − 1 = x + 4 gives x = 5. [1] 2x − 1 = −(x + 4) gives x = −1. [1]
<!-- id: vce-spec12-ia-37 -->

Explanation: Common mistake: solving only 2x − 1 = x + 4 and missing x = −1.

**A881.** Both sides are non-negative, so square: x² − 6x + 9 > x² + 2x + 1. [1] −8x > −8, so x < 1. [1]
<!-- id: vce-spec12-ia-38 -->

Explanation: Common mistake: forgetting to reverse the inequality when dividing by −8, giving x > 1.

**A882.** The parabola must be upright, so k > 0. [1] It must have no real roots: 16 − 4k² < 0, so k² > 4. [1] With k > 0, k > 2. [1]
<!-- id: vce-spec12-ia-39 -->

Explanation: Common mistake: giving k < −2 or k > 2; for k < −2 the parabola is inverted and negative for all x.

**A883.** x² − 2x − 3 = (x − 3)(x + 1), so the x-intercepts are (−1, 0) and (3, 0). [1] The y-intercept is |−3| = 3, so (0, 3). [1] The vertex (1, −4) of the parabola is reflected to the local maximum (1, 4). [1]
<!-- id: vce-spec12-ia-40 -->

Explanation: Common mistake: giving the y-intercept as (0, −3) without applying the absolute value.

**A884.** x² − 5 = 4 gives x² = 9, so x = ±3. [1] x² − 5 = −4 gives x² = 1, so x = ±1. [1]
<!-- id: vce-spec12-ia-41 -->

Explanation: Common mistake: keeping only the positive root in each case.

**A885.** x² = |x|², so (|x| − 5)(|x| + 1) = 0. [1] |x| = −1 is impossible, so |x| = 5 and x = ±5. [1]
<!-- id: vce-spec12-ia-42 -->

Explanation: Common mistake: solving x² − 4x − 5 = 0 instead, which gives the wrong solution x = −1.

**A886.** x/(x − 2) − x = (x − x(x − 2))/(x − 2) = x(3 − x)/(x − 2) > 0. [1] Critical values 0, 2 (excluded) and 3. [1] A sign diagram gives x < 0 or 2 < x < 3. [1]
<!-- id: vce-spec12-ia-43 -->

Explanation: Common mistake: cancelling x from both sides, which loses the sign information and the solutions x < 0.

**A887.** a = (a − b) + b, so by the triangle inequality |a| ≤ |a − b| + |b|. [1] Subtracting |b| gives |a − b| ≥ |a| − |b|. [1]
<!-- id: vce-spec12-ia-44 -->

Explanation: Common mistake: assuming |a − b| = |a| − |b|, which is false, for example, when a = 1 and b = −1.

**A888.** x² − 6x + 10 = (x − 3)² + 1. [1] (x − 3)² ≥ 0, so x² − 6x + 10 ≥ 1 > 0 for all real x. [1]
<!-- id: vce-spec12-ia-45 -->

Explanation: Common mistake: checking a few values of x, which does not prove the statement for all x.

**A889.** CAS gives the roots x ≈ −2.38, −0.29, 0.75 and 1.92. [1] The quartic is positive outside the outer roots and between the middle two: x ≤ −2.38, −0.29 ≤ x ≤ 0.75 or x ≥ 1.92. [1]
<!-- id: vce-spec12-ia-46 -->

Explanation: Common mistake: using strict inequalities, which leaves out the roots themselves where the expression equals 0.

**A890.** CAS gives the roots x ≈ −0.93, 3.35 and 9.59. [1] P(x) > 0 for 3.35 < x < 9.59 (the root −0.93 is outside x ≥ 0). [1]
<!-- id: vce-spec12-ia-47 -->

Explanation: Common mistake: including x < −0.93, where P(x) is also positive but sales cannot be negative.

**A891.** −0.1 < x − 5 < 0.1, so x ∈ (4.9, 5.1). [1]
<!-- id: vce-spec12-ia-48 -->

Explanation: Common mistake: using square brackets, which would include the endpoints.

**A892.** |x + 2| ≤ 3, since |x − (−2)| is the distance from x to −2. [1] −3 ≤ x + 2 ≤ 3, so −5 ≤ x ≤ 1. [1]
<!-- id: vce-spec12-ia-49 -->

Explanation: Common mistake: writing |x − 2| ≤ 3, which is the distance from x to +2.

**A893.** 1/(x + 1) − 1/(x − 1) = ((x − 1) − (x + 1))/((x + 1)(x − 1)) = −2/((x + 1)(x − 1)). [1] This is negative when (x + 1)(x − 1) > 0. [1] x < −1 or x > 1. [1]
<!-- id: vce-spec12-ia-50 -->

Explanation: Common mistake: cross-multiplying to get x − 1 < x + 1, which is true for every x and ignores the signs of the denominators.

**A894.** x² + 3x − 10 ≤ 0, so (x + 5)(x − 2) ≤ 0. [1] −5 ≤ x ≤ 2. [1]
<!-- id: vce-spec12-ia-51 -->

Explanation: Common mistake: solving x ≤ 10 and x + 3 ≤ 10 separately, which is not valid for a product.

**A895.** x² + 3 = mx − 1 gives x² − mx + 4 = 0, which must have no real solutions. [1] m² − 16 < 0, so −4 < m < 4. [1]
<!-- id: vce-spec12-ia-52 -->

Explanation: Common mistake: using m² − 16 ≤ 0, which includes m = ±4, where the line is a tangent and meets the parabola once.

**A896.** For x ≥ 5: 2x − 6 = 6, so x = 6. [1] For 1 ≤ x ≤ 5: the sum is 4, never 6. [1] For x ≤ 1: 6 − 2x = 6, so x = 0. Solutions: x = 0 or x = 6. [1]
<!-- id: vce-spec12-ia-53 -->

Explanation: Common mistake: removing both absolute values with the same sign everywhere, which misses one solution.

**A897.** For x ≥ 0, |x| = x, so the inequality fails; for x < 0, |x| = −x > 0 > x. So x < 0. [1]
<!-- id: vce-spec12-ia-54 -->

Explanation: Common mistake: including x = 0, where |x| = x.

**A898.** A cubic inequality with a sign diagram
<!-- id: vce-spec12-ia-m1 -->
*Multi-part question · 6 marks*

**a.** \(P(x) = (x - 1)(x - 2)(x + 2)\) *(2 marks)*

1. Group: \(x^2(x - 1) - 4(x - 1) = (x - 1)(x^2 - 4)\). *(1 mark)*
2. \(x^2 - 4 = (x - 2)(x + 2)\), so \(P(x) = (x - 1)(x - 2)(x + 2)\). *(1 mark)*

Common mistake: Stopping at \((x - 1)(x^2 - 4)\).

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**b.** \(-2 \le x \le 1\) or \(x \ge 2\) *(2 marks)*

1. The roots are \(-2, 1, 2\). A positive cubic is positive for \(x > 2\), negative on \((1, 2)\), positive on \((-2, 1)\) and negative for \(x < -2\). *(1 mark)*
2. Including the roots: \(-2 \le x \le 1\) or \(x \ge 2\). *(1 mark)*

Common mistake: Using strict inequalities and leaving out the roots, where \(P(x) = 0\).

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**c.** \(-2 < x < 2\), \(x \ne 1\) *(2 marks)*

1. For \(x \ne 1\), \(\dfrac{P(x)}{x - 1} = (x - 2)(x + 2)\), which is negative for \(-2 < x < 2\). *(1 mark)*
2. \(x = 1\) is excluded, since the expression is undefined there: \(-2 < x < 2\), \(x \ne 1\). *(1 mark)*

Common mistake: Cancelling \(x - 1\) and forgetting to exclude \(x = 1\).

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**A899.** An absolute value graph
<!-- id: vce-spec12-ia-m2 -->
*Multi-part question · 5 marks*

**a.** Vertex \((2, -3)\); x-intercepts \((-1, 0)\) and \((5, 0)\); y-intercept \((0, -1)\) *(2 marks)*

1. The vertex is where \(x - 2 = 0\): \((2, -3)\). The y-intercept is \(f(0) = 2 - 3 = -1\). *(1 mark)*
2. \(|x - 2| = 3\) gives \(x = 5\) or \(x = -1\). *(1 mark)*

Common mistake: Finding only the x-intercept \(x = 5\).

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**b.** \(-1 < x < 5\) *(1 mark)*

1. \(|x - 2| < 3\), so \(-1 < x < 5\): the graph is below the axis between its x-intercepts. *(1 mark)*

Common mistake: Giving \(x < -1\) or \(x > 5\), which is where \(f(x) > 0\).

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**c.** \(x = -\dfrac{2}{3}\) or \(x = 10\) *(2 marks)*

1. For \(x \ge 2\): \(x - 5 = \dfrac{x}{2}\), so \(x = 10\), which satisfies \(x \ge 2\). *(1 mark)*
2. For \(x < 2\): \(-1 - x = \dfrac{x}{2}\), so \(x = -\dfrac{2}{3}\), which satisfies \(x < 2\). *(1 mark)*

Common mistake: Not checking each solution against the condition on its case.

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**A900.** Fencing a pen
<!-- id: vce-spec12-ia-m3 -->
*Multi-part question · 5 marks*

**a.** \(A(x) = x(20 - x)\), \(0 < x < 20\) *(2 marks)*

1. The perimeter is \(2x + 2y = 40\), so the other side is \(y = 20 - x\) and \(A = x(20 - x)\). *(1 mark)*
2. Both sides must be positive, so \(0 < x < 20\). *(1 mark)*

Common mistake: Taking the other side as \(40 - x\).

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**b.** \(5.53 \le x \le 14.47\) *(2 marks)*

1. \(x(20 - x) \ge 80\) gives \(x^2 - 20x + 80 \le 0\), with roots \(x = 10 \pm 2\sqrt{5}\). *(1 mark)*
2. The quadratic is \(\le 0\) between its roots: \(5.53 \le x \le 14.47\). *(1 mark)*

Common mistake: Reversing the inequality when rearranging \(-x^2 + 20x - 80 \ge 0\), which gives the region outside the roots.

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**c.** 100 m\(^2\), when \(x = 10\) *(1 mark)*

1. \(A(x) = 100 - (x - 10)^2 \le 100\), with equality at \(x = 10\). *(1 mark)*

Common mistake: Giving the value \(x = 10\) instead of the area.

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**A901.** A rational inequality, then with |x|
<!-- id: vce-spec12-ia-m4 -->
*Multi-part question · 6 marks*

**a.** Combine over the denominator \(x - 1\). *(1 mark)*

1. \(\dfrac{2x + 1 - 3(x - 1)}{x - 1} = \dfrac{2x + 1 - 3x + 3}{x - 1} = \dfrac{4 - x}{x - 1}\). *(1 mark)*

Common mistake: Writing \(-3(x - 1)\) as \(-3x - 3\).

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**b.** \(1 < x \le 4\) *(2 marks)*

1. \(\dfrac{4 - x}{x - 1} \ge 0\): critical values \(x = 4\) (included) and \(x = 1\) (excluded). *(1 mark)*
2. The numerator and denominator have the same sign for \(1 < x \le 4\). *(1 mark)*

Common mistake: Including \(x = 1\), where the expression is undefined.

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**c.** The sign of \(x - 1\) is unknown, so we do not know whether to reverse the inequality. *(1 mark)*

1. Multiplying by a negative number reverses an inequality; \(x - 1\) is negative for \(x < 1\), so the direction would be wrong there. *(1 mark)*

Common mistake: Saying it is invalid because \(x - 1\) might be zero, which is only part of the reason.

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**d.** \(-4 \le x < -1\) or \(1 < x \le 4\) *(2 marks)*

1. Replacing \(x\) by \(|x|\) in part b gives \(1 < |x| \le 4\). *(1 mark)*
2. So \(-4 \le x < -1\) or \(1 < x \le 4\). *(1 mark)*

Common mistake: Giving only the positive interval \(1 < x \le 4\).

Topic: Inequalities and absolute value (vce-spec12-inequalities-and-absolute-value)

**A902.** For x ≥ 1: 2x + 1 ≤ 5, so 1 ≤ x ≤ 2. [1] For −2 ≤ x ≤ 1: (1 − x) + (x + 2) = 3 ≤ 5, true for all such x. [1] For x ≤ −2: −2x − 1 ≤ 5, so −3 ≤ x ≤ −2. [1] Combining: −3 ≤ x ≤ 2. [1]
<!-- id: vce-spec12-ia-c1 -->

Explanation: Common mistake: forgetting the middle interval, where the expression is the constant 3 and every x is a solution.

**A903.** An absolute value is non-negative, so x > 0 is needed, and the inequality is −x < x² − 2x < x. [1] x² − 2x > −x gives x(x − 1) > 0, so x < 0 or x > 1. [1] x² − 2x < x gives x(x − 3) < 0, so 0 < x < 3. [1] Both hold for 1 < x < 3. [1]
<!-- id: vce-spec12-ia-c2 -->

Explanation: Common mistake: solving only x² − 2x < x and giving 0 < x < 3; at x = 1/2, |x² − 2x| = 3/4 > 1/2.

#### Reciprocal and rational functions

**A904.** B. It has a vertical asymptote at x = 3
<!-- id: vce-spec12-rf-1 -->

Explanation: Where f(x) = 0, 1/f(x) is undefined and grows without bound, so x = 3 becomes a vertical asymptote. It is not a hole because the values blow up rather than approach a finite limit.

**A905.** C. local minimum at (2, 1/5)
<!-- id: vce-spec12-rf-2 -->

Explanation: Taking the reciprocal reverses the order of positive values, so a maximum becomes a minimum and the y-value becomes 1/5. Keeping the maximum label (A) forgets the reversal.

**A906.** D. x = 2
<!-- id: vce-spec12-rf-3 -->

Explanation: The denominator is zero when 3x − 6 = 0, so x = 2. Option A is the x-intercept (numerator zero) and y = 2/3 is the horizontal asymptote.

**A907.** A. y = 2
<!-- id: vce-spec12-rf-4 -->

Explanation: As x → ±∞ the constants are negligible, so y → 4x/2x = 2. The value −5/2 is the vertical asymptote x = −5/2, not a horizontal one.

**A908.** B. y ≠ 2
<!-- id: vce-spec12-rf-5 -->

Explanation: The horizontal asymptote is y = 2 and the graph never reaches it, so the range is all reals except 2. The excluded value 1 belongs to the domain, not the range.

**A909.** C. −1/4
<!-- id: vce-spec12-rf-6 -->

Explanation: When x = 0, y = 1/(0 − 4) = −1/4. Dropping the sign (A) forgets that x² − 4 is negative at x = 0.

**A910.** D. (3, 1)
<!-- id: vce-spec12-rf-7 -->

Explanation: Points where f(x) = ±1 are shared. At x = 3, f = 1 and 1/f = 1, so (3, 1) is on both. At x = 1, f = −1 so the point is (1, −1), not (1, 1).

**A911.** A. 12
<!-- id: vce-spec12-rf-8 -->

Explanation: By AM–GM, 4x + 9/x ≥ 2√(4x · 9/x) = 2√36 = 12, with equality when 4x = 9/x, that is x = 3/2. The value 13 is y at x = 1, which is not the minimum.

**A912.** C. x = 0 and y = x
<!-- id: vce-spec12-rf-9 -->

Explanation: The term 1/x is undefined at x = 0 (vertical asymptote), and for large |x| the 1/x term vanishes so the graph approaches the oblique line y = x. There is no horizontal asymptote.

**A913.** D. y > −1
<!-- id: vce-spec12-rf-10 -->

Explanation: Since 2/(x + 3)² > 0 for all x ≠ −3, y > −1. Option A would apply to a hyperbola with a sign change, not to a squared denominator.

**A914.** A. (−2, 0)
<!-- id: vce-spec12-rf-11 -->

Explanation: Set the numerator to zero: x + 2 = 0 gives x = −2. The point (0, −2) is the y-intercept, since y = 2/(−1) = −2 at x = 0.

**A915.** B. 0 < y ≤ 1
<!-- id: vce-spec12-rf-12 -->

Explanation: The minimum of f becomes the maximum of 1/f, so the maximum is 1 at x = 0. As |x| grows y approaches 0 but never reaches it, giving 0 < y ≤ 1.

**A916.** Vertical asymptote: x + 2 = 0, so x = −2. [1] Horizontal asymptote: as x → ±∞, y → 3x/x, so y = 3. [1]
<!-- id: vce-spec12-rf-13 -->

Explanation: One mark for x = −2 from the zero of the denominator, one for y = 3 from the ratio of leading coefficients. Writing y = −1/2 uses the constant terms instead.

**A917.** x-intercept: 2x + 3 = 0, so (−3/2, 0). [1] y-intercept: y = 3/(−1) = −3, so (0, −3). [1] Asymptotes: x = 1 and y = 2. [1]
<!-- id: vce-spec12-rf-14 -->

Explanation: One mark for each intercept and one for both asymptotes. Getting the y-intercept as 3 forgets to divide by the −1 in the denominator.

**A918.** f(x) = 0 at x = ±3, so vertical asymptotes x = 3 and x = −3. [1] f has a minimum of −9 at x = 0, so 1/f has a local maximum at (0, −1/9). [1]
<!-- id: vce-spec12-rf-15 -->

Explanation: First mark: asymptotes at x = ±3 where f(x) = 0. Second mark: the local maximum at (0, −1/9) from f's minimum. Calling it a minimum misses that the reciprocal reverses the nature.

**A919.** Asymptotes: x = 1 and y = 3. [1] Since 2/(x − 1)² > 0, the range is y > 3. [1] When x = 0, y = 2/1 + 3 = 5, so the y-intercept is (0, 5). [1]
<!-- id: vce-spec12-rf-16 -->

Explanation: One mark for asymptotes x = 1 and y = 3, one for range y > 3, and one for the y-intercept (0, 5). Writing y ≥ 3 includes a value the graph never reaches.

**A920.** (√x − 1/√x)² = x − 2 + 1/x. [1] Since a square is non-negative, x − 2 + 1/x ≥ 0, so x + 1/x ≥ 2. [1] Equality when √x = 1/√x, that is x = 1. [1]
<!-- id: vce-spec12-rf-17 -->

Explanation: One mark for expanding the square, one for using non-negativity of squares to reach the inequality, and one for equality at x = 1. Testing a few values isn't a proof.

**A921.** Vertical asymptote x = 2 gives c = −2. [1] Horizontal asymptote y = a gives a = 3. [1] y-intercept b/c = 1 gives b = −2, so y = (3x − 2)/(x − 2). [1] x-intercept: 3x − 2 = 0, so (2/3, 0). [1]
<!-- id: vce-spec12-rf-18 -->

Explanation: One mark each for c = −2, a = 3, b = −2, and the x-intercept (2/3, 0). Taking c = 2 is the sign error that comes from reading x + c = 0 too quickly.

**A922.** Domain: 2x + 1 ≠ 0, so x ≠ −1/2. [1] Horizontal asymptote y = 1/2 is never reached, so range is y ≠ 1/2. [1]
<!-- id: vce-spec12-rf-19 -->

Explanation: One mark for the domain x ≠ −1/2, one for the range y ≠ 1/2. Giving the range as all real numbers ignores the horizontal asymptote.

**A923.** B. (−4, 0) and (0, −4)
<!-- id: vce-spec12-rf-20 -->

Explanation: Setting y = 0 gives x + 4 = 0, so x = −4; setting x = 0 gives y = 4/(−1) = −4, so the intercepts are (−4, 0) and (0, −4). The tempting pair (−4, 0) and (0, 4) forgets that the denominator x − 1 is negative when x = 0.

**A924.** D. y = 5
<!-- id: vce-spec12-rf-21 -->

Explanation: For large values of x the ratio (5x + 2)/(x − 4) approaches the ratio of the leading coefficients, 5/1 = 5, so the horizontal asymptote is y = 5. The tempting choice y = 0 would apply only if the denominator had higher degree than the numerator.

**A925.** A. all real x except −3 and 5
<!-- id: vce-spec12-rf-22 -->

Explanation: The function is undefined only where the denominator is zero, at x = −3 and x = 5, so the domain is all real numbers except −3 and 5. The tempting option that also excludes 1 confuses a zero of the numerator with a value excluded from the domain; x = 1 is allowed because the factor x − 1 is not in the denominator.

**A926.** Since x > 0, multiplying by x gives 2x² + 8 ≤ 9x, that is 2x² − 9x + 8 ≤ 0. [1] The roots of 2x² − 9x + 8 = 0 are x = (9 ± √(81 − 64))/4 = (9 ± √17)/4. [1] Since the parabola opens upwards, the inequality holds between the roots, and both roots are positive, so the solution is (9 − √17)/4 ≤ x ≤ (9 + √17)/4. [1]
<!-- id: vce-spec12-rf-23 -->

Explanation: Marks for correctly multiplying by the positive quantity x, for finding both roots using the quadratic formula, and for selecting the interval between the roots and checking the roots are positive.

**A927.** The denominator is zero at x = −3, and the numerator is −13 there, so the vertical asymptote is x = −3. [1] As x becomes large the ratio approaches 2/1, so the horizontal asymptote is y = 2. [1]
<!-- id: vce-spec12-rf-24 -->

Explanation: One mark for the vertical asymptote from the zero of the denominator, and one for the horizontal asymptote from the ratio of the leading coefficients.

**A928.** x + 4/x = k with x ≠ 0 gives x² − kx + 4 = 0. [1] Discriminant: k² − 16. [1] Two solutions need k² − 16 > 0. [1] So k < −4 or k > 4 (and x = 0 is never a root since the constant term is 4). [1]
<!-- id: vce-spec12-rf-c1 -->

Explanation: One mark for the quadratic x² − kx + 4 = 0, one for its discriminant, one for requiring it to be positive, and one for k < −4 or k > 4 with x = 0 ruled out. Using ≥ includes the tangent cases with only one intersection.

#### Circles, ellipses and hyperbolas

**A929.** C. centre (3, −2), radius 4
<!-- id: vce-spec12-cn-1 -->

Explanation: Complete the square: (x − 3)² + (y + 2)² = 3 + 9 + 4 = 16, so radius 4. Option B gives the radius squared.

**A930.** A. −4 ≤ y ≤ 0
<!-- id: vce-spec12-cn-2 -->

Explanation: The centre has y = −2 and the semi-axis in the y direction is √4 = 2, so −4 ≤ y ≤ 0. Option B wrongly uses 3, the x semi-axis.

**A931.** D. y = ±(3/4)x
<!-- id: vce-spec12-cn-3 -->

Explanation: Here a = 4 and b = 3, and the asymptotes are y = ±(b/a)x = ±(3/4)x. Option A inverts the gradient.

**A932.** B. 4x² + 9y² = 36
<!-- id: vce-spec12-cn-4 -->

Explanation: 4x² + 9y² = 36 gives x²/9 + y²/4 = 1, an ellipse. Option C is a circle (equal coefficients), A has a minus sign so is a hyperbola.

**A933.** C. (−3, 3) and (−3, −1)
<!-- id: vce-spec12-cn-5 -->

Explanation: The y-term is positive, so the hyperbola opens up and down from centre (−3, 1) with a = 2, giving (−3, 3) and (−3, −1). Option B uses the x direction with b = 5.

**A934.** D. (3, 3) and (−3, −3)
<!-- id: vce-spec12-cn-6 -->

Explanation: Substituting gives 2x² = 18, so x = ±3 and y = x. Option B ignores that y = x.

**A935.** A. (x − 3)² + (y + 1)² = 13
<!-- id: vce-spec12-cn-7 -->

Explanation: The centre is the midpoint (3, −1) and r² = (distance/2)² = 52/4 = 13. Option B uses the diameter squared.

**A936.** B. 8
<!-- id: vce-spec12-cn-8 -->

Explanation: Dividing by 16 gives x²/4 + y²/16 = 1, so the larger semi-axis is 4 (along y) and the major axis has length 8. Option C is a² rather than 2a.

**A937.** C. (1, −2)
<!-- id: vce-spec12-cn-9 -->

Explanation: Completing the square gives (x − 1)² + 4(y + 2)² = 4, so the centre is (1, −2). Sign errors give options A and B.

**A938.** D. 0
<!-- id: vce-spec12-cn-10 -->

Explanation: Substituting gives x² + 6x + 10 = 0 with discriminant 36 − 40 < 0, so no intersection. The distance from the origin to the line is 6/√2 ≈ 4.24 > 4.

**A939.** A. y = ±(3/2)x
<!-- id: vce-spec12-cn-11 -->

Explanation: For this vertically opening hyperbola, a = 3 (y) and b = 2 (x), and the asymptotes are y = ±(a/b)x = ±(3/2)x. Option B is the gradient for the x-version.

**A940.** B. x ≤ −3 or x ≥ 3
<!-- id: vce-spec12-cn-12 -->

Explanation: x²/9 = 1 + y²/16 ≥ 1, so x² ≥ 9, giving x ≤ −3 or x ≥ 3. Option A would be the domain of an ellipse.

**A941.** (x + 4)² + (y − 1)² = 16 + 1 − 8 = 9. [1] Centre (−4, 1), radius 3. [1]
<!-- id: vce-spec12-cn-13 -->

Explanation: First mark: complete the square on both variables. Second mark: centre (−4, 1), radius 3. Forgetting to move the constant 8 gives radius √17.

**A942.** r² = (5 − 2)² + (1 + 3)² = 9 + 16 = 25. [1] Equation: (x − 2)² + (y + 3)² = 25. [1]
<!-- id: vce-spec12-cn-14 -->

Explanation: First mark: r² = 25 from the distance formula. Second mark: the equation. Writing (x + 2)² flips the centre's sign.

**A943.** Substitute: x² + (x + 1)² = 5, so 2x² + 2x − 4 = 0. [1] x² + x − 2 = 0, so x = 1 or x = −2. [1] Points (1, 2) and (−2, −1). [1]
<!-- id: vce-spec12-cn-15 -->

Explanation: One mark for substituting to get the quadratic, one for x = 1 or −2, and one for both points. Giving only x-values without the y-coordinates loses the last mark.

**A944.** Dividing by 36: x²/4 + y²/9 = 1. [1] Intercepts: (±2, 0) and (0, ±3). [1] Domain −2 ≤ x ≤ 2 and range −3 ≤ y ≤ 3. [1]
<!-- id: vce-spec12-cn-16 -->

Explanation: One mark for the standard form, one for all four intercepts, and one for the domain and range. Swapping a and b gives intercepts at (±3, 0) and (0, ±2).

**A945.** Centre (2, −1). [1] a = 3, so vertices (5, −1) and (−1, −1). [1] Asymptotes y + 1 = ±(4/3)(x − 2). [1]
<!-- id: vce-spec12-cn-17 -->

Explanation: One mark each for the centre, the two vertices, and both asymptotes. Using 4/3 as the horizontal shift instead of the slope is a common mix-up.

**A946.** 4(x + 1)² − 4 − [(y − 2)² − 4] − 4 = 0, so 4(x + 1)² − (y − 2)² = 4. [1] (x + 1)² − (y − 2)²/4 = 1, a hyperbola. [1] Centre (−1, 2), a = 1, b = 2, asymptotes y − 2 = ±2(x + 1). [1]
<!-- id: vce-spec12-cn-18 -->

Explanation: One mark for completing the square, one for standard form showing a hyperbola, and one for the centre and asymptotes. Sign errors when factoring −1 out of the y terms are the usual problem.

**A947.** Substitute: x² + (x + k)² = 25, so 2x² + 2kx + k² − 25 = 0. [1] Discriminant: 4k² − 8(k² − 25) = 200 − 4k². [1] Tangent when discriminant = 0: k² = 50. [1] k = ±5√2. [1]
<!-- id: vce-spec12-cn-19 -->

Explanation: One mark for the substituted quadratic, one for the discriminant 200 − 4k², one for setting it to zero, and one for k = ±5√2. Giving only the positive value loses the last mark.

**A948.** D. 4
<!-- id: vce-spec12-cn-20 -->

Explanation: Dividing by 144 gives x²/16 + y²/9 = 1, so a² = 16 and the semi-major axis is a = 4. The tempting answer 3 is the semi-minor axis, since 9 is the larger coefficient in the original equation but the smaller denominator once it is written in standard form.

**A949.** B. (±3, 0)
<!-- id: vce-spec12-cn-21 -->

Explanation: Here a² = 25 and b² = 16 with a > b, so the foci lie on the x-axis with c² = a² − b² = 9, giving c = 3 and foci (±3, 0). The tempting option using a² + b² would give c² = 41, which is the calculation for a hyperbola, not an ellipse.

**A950.** A. centre (2, −5), radius 4
<!-- id: vce-spec12-cn-22 -->

Explanation: Comparing with (x − h)² + (y − k)² = r² gives h = 2, k = −5 and r = √16 = 4. The tempting choice with centre (2, 5) reads y + 5 as y − 5, but y + 5 = y − (−5), so k = −5.

**A951.** Completing the square in x gives x² − 6x = (x − 3)² − 9, and in y gives y² + 8y = (y + 4)² − 16. [1] Substituting, (x − 3)² + (y + 4)² = −21 + 9 + 16 = 4. [1] Since the right side is positive, this is a circle with centre (3, −4) and radius 2. [1]
<!-- id: vce-spec12-cn-23 -->

Explanation: Marks for completing both squares, for moving the constants to the right side to get 4, and for identifying the centre and radius as the square root of 4.

**A952.** The circle is (x + 2)² + (y − 3)² = 25. [1] Expanding, x² + 4x + 4 + y² − 6y + 9 = 25, which simplifies to x² + y² + 4x − 6y − 12 = 0. [1]
<!-- id: vce-spec12-cn-24 -->

Explanation: One mark for the centre-radius form with the correct signs, and one for expanding and collecting terms into general form.

**A953.** The vertex is 4 units from the centre horizontally, so a = 4. [1] Asymptote gradient b/a = 3/4, so b = 3. [1] Equation: (x − 1)²/16 − (y − 2)²/9 = 1. [1] At x = 9: 64/16 = 4, so (y − 2)²/9 = 3, (y − 2)² = 27, y = 2 ± 3√3. [1]
<!-- id: vce-spec12-cn-c1 -->

Explanation: One mark each for a = 4, b = 3, the equation, and y = 2 ± 3√3 at x = 9. Taking b/a = 3/4 as a/b reverses the roles and changes the equation.

#### Parametric equations

**A954.** A. y = (x − 7)/2
<!-- id: vce-spec12-pe-1 -->

Explanation: From y = t − 3, t = y + 3, so x = 2y + 7 and y = (x − 7)/2. Option B treats t as x.

**A955.** C. y² = 4x
<!-- id: vce-spec12-pe-2 -->

Explanation: Since t = y/2, x = y²/4, so y² = 4x. Option A forgets to square the 2.

**A956.** B. x² + y² = 9
<!-- id: vce-spec12-pe-3 -->

Explanation: cos²t + sin²t = 1 gives (x/3)² + (y/3)² = 1, so x² + y² = 9. Option A uses the radius squared incorrectly.

**A957.** D. x²/4 + y²/25 = 1
<!-- id: vce-spec12-pe-4 -->

Explanation: (x/2)² + (y/5)² = cos²t + sin²t = 1. Option A swaps the denominators.

**A958.** A. −1 ≤ y ≤ 3
<!-- id: vce-spec12-pe-5 -->

Explanation: y = (t − 1)² − 1 has minimum −1 at t = 1 and at the endpoints y = 0 (t = 0) and y = 3 (t = 3), so −1 ≤ y ≤ 3. Option B ignores the minimum inside the interval.

**A959.** C. a quarter circle of radius 2 in the first quadrant
<!-- id: vce-spec12-pe-6 -->

Explanation: For 0 ≤ t ≤ π/2 both x and y are non-negative, so only the first-quadrant quarter of the circle x² + y² = 4 is traced.

**A960.** D. clockwise starting at (3, 0)
<!-- id: vce-spec12-pe-7 -->

Explanation: At t = 0 the particle is at (3, 0), and at t = π/2 it is at (0, −3), so it moves clockwise. The negative sign on y reverses the usual direction.

**A961.** B. 3
<!-- id: vce-spec12-pe-8 -->

Explanation: x = 7 gives t = 3, and y = 9 − 4 = 5 checks. Option C satisfies y = 5 but gives x = 1.

**A962.** C. x = t + 1, y = 3t + 1
<!-- id: vce-spec12-pe-9 -->

Explanation: With x = t + 1, y = 3t + 1 = 3(x − 1) + 1 = 3x − 2. The others give y = x/3 − 2, y = 3x − 4 and y = 3x + 2.

**A963.** D. centre (1, −3), radius 2
<!-- id: vce-spec12-pe-10 -->

Explanation: (x − 1)² + (y + 3)² = 4(cos²t + sin²t) = 4, so centre (1, −3) and radius 2. Option B uses r² as the radius.

**A964.** A. t = 1
<!-- id: vce-spec12-pe-11 -->

Explanation: 3t = 4 − t² gives t² + 3t − 4 = 0, so (t + 4)(t − 1) = 0. Since t ≥ 0, t = 1 (t = −4 is rejected).

**A965.** B. y = 1/x²
<!-- id: vce-spec12-pe-12 -->

Explanation: t = 1/x, so y = 1/x² with x ≠ 0. Option A substitutes t = x instead of t = 1/x.

**A966.** From x = 4 − t, t = 4 − x. [1] y = (4 − x)² + 1. [1]
<!-- id: vce-spec12-pe-13 -->

Explanation: First mark: t = 4 − x. Second mark: y = (4 − x)² + 1. Expanding is optional, but sign errors in t = x − 4 are not.

**A967.** cos t = x/3 and sin t = (y − 1)/2, so x²/9 + (y − 1)²/4 = 1. [1] For 0 ≤ t ≤ π, sin t ranges over 0 to 1, so y ranges from 1 to 3. [1] So 1 ≤ y ≤ 3, and the curve is the upper half of the ellipse. [1]
<!-- id: vce-spec12-pe-14 -->

Explanation: One mark for the ellipse equation, one for y ranging from 1 to 3 because sin t is non-negative on [0, π], and one for identifying the upper half. Giving the full ellipse ignores the restricted t.

**A968.** x = 2 + 5 cos t, y = −1 + 5 sin t. [1] 0 ≤ t ≤ 2π. [1]
<!-- id: vce-spec12-pe-15 -->

Explanation: First mark: x = 2 + 5 cos t, y = −1 + 5 sin t. Second mark: 0 ≤ t ≤ 2π. Swapping sin and cos would start the curve at the wrong point.

**A969.** t = x/2, so y = 4x − x²/4. [1] y = t(8 − t) = 0 gives t = 8 (t = 0 is the start). [1] Position x = 16, so the ball lands at (16, 0). [1]
<!-- id: vce-spec12-pe-16 -->

Explanation: One mark for y = 4x − x²/4, one for t = 8, and one for landing at (16, 0). Using t = 0 as the landing time misses the second root.

**A970.** x² = t² + 2 + 1/t². [1] y² = t² − 2 + 1/t². [1] Subtracting gives x² − y² = 4, which is a hyperbola (x²/4 − y²/4 = 1). [1]
<!-- id: vce-spec12-pe-17 -->

Explanation: One mark for x², one for y², and one for subtracting to 4 and naming a hyperbola. Calling it an ellipse is the common error when the minus sign is overlooked.

**A971.** t = 0 gives (1, 3) and t = 3 gives (7, 0). [1] t = (x − 1)/2, so y = 3 − (x − 1)/2 = (7 − x)/2. [1] Domain 1 ≤ x ≤ 7. [1]
<!-- id: vce-spec12-pe-18 -->

Explanation: One mark for both endpoints, one for the Cartesian equation, and one for the domain 1 ≤ x ≤ 7. Leaving out the domain describes an infinite line, not a segment.

**A972.** t = x/2, so A's path is y = x²/4. [1] Equal x-coordinates: 2t = 8 − 2t gives t = 2. [1] At t = 2, A has y = 4 and B has y = 4, so they collide. [1] Position (4, 4). [1]
<!-- id: vce-spec12-pe-19 -->

Explanation: One mark for A's path, one for t = 2 from equal x-coordinates, one for checking the y-coordinates also match, and one for (4, 4). Showing the paths cross without matching times doesn't prove a collision.

**A973.** B. (4, −3)
<!-- id: vce-spec12-pe-20 -->

Explanation: With t = x − 2, y = (x − 2)² − 4(x − 2) + 1 = x² − 8x + 13 = (x − 4)² − 3, so the vertex is (4, −3). The tempting answer (2, 1) is the point where t = 0, which is not the vertex of the parabola.

**A974.** C. y² = x³
<!-- id: vce-spec12-pe-21 -->

Explanation: Here y² = t⁶ and x³ = t⁶, so y² = x³; equivalently y = ±x^(3/2) is captured by the single equation y² = x³. The tempting answer y = x³ wrongly treats y as (t²)³ = t⁶, but y = t³, so squaring y and cubing x both give t⁶.

**A975.** B. y = 2x + 7
<!-- id: vce-spec12-pe-22 -->

Explanation: From x = t − 2 we get t = x + 2, so y = 2(x + 2) + 3 = 2x + 7. The tempting answer y = 2x + 5 comes from forgetting to double the 2 when substituting t = x + 2.

**A976.** Rearranging y = 1/(t − 1) gives t − 1 = 1/y, so t = 1 + 1/y (with y ≠ 0). [1] Then x = t/(t − 1) = (1 + 1/y)/(1/y) = y + 1, so the Cartesian equation is y = x − 1. [1] Since 1/(t − 1) is never zero, y ≠ 0, so the point (1, 0) is missing from the curve. [1]
<!-- id: vce-spec12-pe-23 -->

Explanation: Marks for expressing the parameter in terms of y, for simplifying to the line y = x − 1, and for recognising that the excluded value y = 0 removes the point (1, 0).

**A977.** From x/3 = sin t and y/2 = cos t, the identity sin²t + cos²t = 1 gives x²/9 + y²/4 = 1. [1] On the x-axis y = 0 gives x = ±3, so the points are (3, 0) and (−3, 0). [1] On the y-axis x = 0 gives y = ±2, so the points are (0, 2) and (0, −2). [1]
<!-- id: vce-spec12-pe-24 -->

Explanation: Marks for using the Pythagorean identity to eliminate t, for the two x-axis intercepts, and for the two y-axis intercepts.

**A978.** cos 2t = 1 − 2 sin²t. [1] So y = 1 − 2x². [1] Since −1 ≤ sin t ≤ 1, the domain is −1 ≤ x ≤ 1. [1] At x = 0, y = 1 and at x = ±1, y = −1, so the range is −1 ≤ y ≤ 1. [1]
<!-- id: vce-spec12-pe-c1 -->

Explanation: One mark for the double angle identity, one for y = 1 − 2x², one for the domain from sin t, and one for the range. Giving the domain as all real x forgets that x = sin t is bounded.

#### Polar coordinates and curves

**A979.** B. (2, 2√3)
<!-- id: vce-spec12-po-1 -->

Explanation: x = 4 cos(π/3) = 2 and y = 4 sin(π/3) = 2√3. Option A swaps cosine and sine.

**A980.** D. (√2, 3π/4)
<!-- id: vce-spec12-po-2 -->

Explanation: r = √2 and the point is in the second quadrant, so θ = 3π/4. Option A is the angle for (1, 1).

**A981.** A. (−3, 7π/6)
<!-- id: vce-spec12-po-3 -->

Explanation: A negative r reverses direction, which is the same as adding π to the angle: (−3, π/6 + π) = (−3, 7π/6).

**A982.** C. x² + y² = 16
<!-- id: vce-spec12-po-4 -->

Explanation: r² = x² + y², so r = 4 gives x² + y² = 16, a circle of radius 4 centred at the origin.

**A983.** B. y = −√3 x
<!-- id: vce-spec12-po-5 -->

Explanation: The gradient is tan(2π/3) = −√3. Option A uses tan(π/3).

**A984.** D. (x − 3)² + y² = 9
<!-- id: vce-spec12-po-6 -->

Explanation: Multiply by r: x² + y² = 6x, so (x − 3)² + y² = 9. Option B forgets to halve the diameter.

**A985.** A. centre (0, 2) and radius 2
<!-- id: vce-spec12-po-7 -->

Explanation: r² = 4r sin θ gives x² + y² = 4y, so x² + (y − 2)² = 4. The sine form gives a centre on the y-axis.

**A986.** C. 6
<!-- id: vce-spec12-po-8 -->

Explanation: cos θ has maximum 1 at θ = 0, so r = 3(2) = 6.

**A987.** D. π
<!-- id: vce-spec12-po-9 -->

Explanation: 1 + cos θ = 0 gives cos θ = −1, so θ = π. At θ = 0, r takes its maximum value 4.

**A988.** B. (−2π, 0)
<!-- id: vce-spec12-po-10 -->

Explanation: r = 2π, x = 2π cos π = −2π, y = 2π sin π = 0. Option D confuses r with the value 2.

**A989.** A. r = 2 sin θ
<!-- id: vce-spec12-po-11 -->

Explanation: r² = 2r sin θ, so r = 2 sin θ. Option B swaps y and x.

**A990.** C. r = 3/sin θ
<!-- id: vce-spec12-po-12 -->

Explanation: y = r sin θ = 3 gives r = 3/sin θ. Option D would be the line x = 3.

**A991.** r = √(12 + 4) = 4. [1] The point is in the second quadrant with tan θ = −1/√3, so θ = 5π/6. [1]
<!-- id: vce-spec12-po-13 -->

Explanation: First mark: r = 4. Second mark: θ = 5π/6 in the second quadrant. Giving −π/6 from tan⁻¹ alone puts the point in the wrong quadrant.

**A992.** x = 6 cos(2π/3) = −3. [1] y = 6 sin(2π/3) = 3√3. So (−3, 3√3). [1]
<!-- id: vce-spec12-po-14 -->

Explanation: First mark: x = r cos θ = −3. Second mark: y = r sin θ = 3√3, so the point sits in the second quadrant. Using cos(2π/3) = +½ gives the wrong quadrant and loses the first mark.

**A993.** Multiply by r: r² = −4r cos θ. [1] x² + y² = −4x, so (x + 2)² + y² = 4. [1] Centre (−2, 0), radius 2. [1]
<!-- id: vce-spec12-po-15 -->

Explanation: One mark for multiplying by r, one for converting to x² + y² = −4x and completing the square, and one for centre (−2, 0), radius 2. Getting a centre of (2, 0) is the sign slip.

**A994.** Expanding: x² + y² + 6y = 0. [1] r² + 6r sin θ = 0, so r = −6 sin θ. [1] For r ≥ 0 the maximum is 6, at θ = 3π/2. [1]
<!-- id: vce-spec12-po-16 -->

Explanation: One mark for expanding, one for r = −6 sin θ, and one for the maximum of 6 at θ = 3π/2. Writing r = 6 sin θ gives the circle above the x-axis instead.

**A995.** (a) Maximum r = 6 at θ = 0. [1] (b) 1 + cos θ = 0 gives θ = π. [1] (c) At θ = π/2, r = 3, so the point is (3 cos(π/2), 3 sin(π/2)) = (0, 3). [1]
<!-- id: vce-spec12-po-17 -->

Explanation: One mark per part: r = 6 at θ = 0, r = 0 at θ = π, and (0, 3) at θ = π/2. Using degrees in the conversion causes errors in part (c).

**A996.** 6 = a(3π), so a = 2/π. [1] When θ = π, r = (2/π)π = 2. [1] Cartesian: (2 cos π, 2 sin π) = (−2, 0). [1]
<!-- id: vce-spec12-po-18 -->

Explanation: One mark each for a = 2/π, r = 2 at θ = π, and Cartesian (−2, 0). Taking a = 2π inverts the relationship.

**A997.** Equate: 4 cos θ = 2. [1] cos θ = 1/2. [1] θ = ±π/3, giving polar points (2, π/3) and (2, −π/3). [1] Cartesian: (1, √3) and (1, −√3). [1]
<!-- id: vce-spec12-po-19 -->

Explanation: One mark for equating, one for cos θ = ½, one for both polar points, and one for both Cartesian points. Giving only θ = π/3 misses the second intersection.

**A998.** B. r sin θ = −2
<!-- id: vce-spec12-po-20 -->

Explanation: Since y = r sin θ, the line y = −2 is r sin θ = −2. The tempting option r = −2 describes the circle of radius 2 centred at the origin, not a line, because it fixes the distance from the origin.

**A999.** C. π/2 and 3π/2
<!-- id: vce-spec12-po-21 -->

Explanation: The pole is reached when r = 0, that is cos θ = 0, which gives θ = π/2 and 3π/2 in 0 ≤ θ < 2π. The tempting pair 0 and π gives r = 5 and r = −5, which are both the point (5, 0), the furthest point from the pole.

**A1000.** A. the vertical line x = 2
<!-- id: vce-spec12-po-22 -->

Explanation: Since x = r cos θ, the equation becomes x = 2, which is the vertical line through (2, 0). The tempting choice of a circle of radius 2 would be r = 2, where the distance from the origin is fixed rather than the x-coordinate.

**A1001.** Since tan(π/4) = 1, the ray is the part of the line y = x with x ≥ 0. [1] On the ray, y = r sin(π/4) = r/√2, which increases with r, so the greatest y-coordinate occurs at r = 5 and equals 5/√2 = 5√2/2. [1]
<!-- id: vce-spec12-po-23 -->

Explanation: One mark for recognising the ray as part of y = x with x ≥ 0, and one for maximising y = r sin(π/4) at the largest allowed r.

**A1002.** Substituting x = r cos θ and x² + y² = r² gives r² = 6r cos θ. [1] For r ≠ 0 this is r = 6 cos θ (the pole r = 0 is already on the curve), which is the polar equation. [1] Completing the square in x gives (x − 3)² + y² = 9, so the circle has centre (3, 0) and radius 3. [1]
<!-- id: vce-spec12-po-24 -->

Explanation: Marks for substituting the polar relationships, for dividing by r to get r = 6 cos θ, and for rewriting the Cartesian equation in centre-radius form.

**A1003.** Multiply by r: r² = 6r cos θ + 8r sin θ. [1] x² + y² = 6x + 8y. [1] x² − 6x + y² − 8y = 0, so (x − 3)² + (y − 4)² = 25. [1] Centre (3, 4), radius 5. [1]
<!-- id: vce-spec12-po-c1 -->

Explanation: One mark each for multiplying by r, converting to Cartesian, completing the square, and stating centre (3, 4) and radius 5. Dividing by r instead of multiplying gives the wrong equation.

#### Loci and conics

**A1004.** D. the perpendicular bisector of AB
<!-- id: vce-spec12-loci-and-conics-1 -->

Explanation: Every point on the perpendicular bisector is the same distance from A and B, and no other point is.

**A1005.** B. x² = 8y
<!-- id: vce-spec12-loci-and-conics-2 -->

Explanation: For focus (0, a) and directrix y = −a, the equation is x² = 4ay.

**A1006.** C. (0, 3)
<!-- id: vce-spec12-loci-and-conics-3 -->

Explanation: x² = 12y = 4ay, so a = 3.

**A1007.** C. x²/25 + y²/16 = 1
<!-- id: vce-spec12-loci-and-conics-4 -->

Explanation: 2a = 10, so a = 5. c = 3, so b² = a² − c² = 25 − 9 = 16.

**A1008.** A. a hyperbola
<!-- id: vce-spec12-loci-and-conics-5 -->

Explanation: A constant sum gives an ellipse, and a constant (non-zero) difference gives a hyperbola.

**A1009.** A. (x − 1)² + y² = 1
<!-- id: vce-spec12-loci-and-conics-6 -->

Explanation: Multiply by r: r² = 2r cos θ, so x² + y² = 2x, or (x − 1)² + y² = 1.

**A1010.** x² + y² = (x − 4)² + (y − 2)², so 0 = −8x + 16 − 4y + 4. This gives y = −2x + 5.
<!-- id: vce-spec12-loci-and-conics-7 -->

Explanation: Check: the midpoint (2, 1) is on the line, and −2 is perpendicular to the gradient of AB, ½.

**A1011.** x² + y² = 4[(x − 3)² + y²], so 3x² − 24x + 36 + 3y² = 0. Dividing by 3 gives x² − 8x + 12 + y² = 0, or (x − 4)² + y² = 4. This is a circle with centre (4, 0) and radius 2.
<!-- id: vce-spec12-loci-and-conics-8 -->

Explanation: Square both sides first. The factor 2 becomes 4.

**A1012.** The distance to the focus equals the distance to the directrix: (x − 3)² + (y − 1)² = (x + 1)². So (y − 1)² = (x + 1)² − (x − 3)² = 8x − 8. The equation is (y − 1)² = 8(x − 1).
<!-- id: vce-spec12-loci-and-conics-9 -->

Explanation: The vertex (1, 1) is halfway between the focus and the directrix.

**A1013.** t = y/4, so x = 2y²/16 = y²/8, or y² = 8x. This is a parabola of the form y² = 4ax with a = 2. The focus is (2, 0) and the directrix is x = −2.
<!-- id: vce-spec12-loci-and-conics-10 -->

Explanation: Because t can be any real number, the whole parabola is traced.

**A1014.** r + r cos θ = 4, so r = 4 − x. Squaring gives x² + y² = 16 − 8x + x², so y² = 16 − 8x = −8(x − 2). This is a parabola with vertex (2, 0) that opens to the left.
<!-- id: vce-spec12-loci-and-conics-c1 -->

Explanation: Its focus is the origin, as r = 4 − x says that the distance to the origin equals the distance to the line x = 4.

### Simulation, sampling and sample means

#### Simulation and random sampling

**A1015.** C. sample statistic
<!-- id: vce-spec12-sr-1 -->

Explanation: A value calculated from a sample is a statistic. The matching parameter would be the mean sleep time of all 1200 students.

**A1016.** A. systematic sampling
<!-- id: vce-spec12-sr-2 -->

Explanation: Selecting at a fixed interval from a random start is systematic sampling. In a simple random sample every subset is equally likely, which is not true here.

**A1017.** D. 30
<!-- id: vce-spec12-sr-3 -->

Explanation: Year 12 is 600/1000 of the school, and 0.6 × 50 = 30. Option B takes equal numbers from each year.

**A1018.** B. gym users exercise more than typical residents, so the sample is unrepresentative
<!-- id: vce-spec12-sr-4 -->

Explanation: The selection of gym-goers excludes people who do not exercise, so results overestimate. Nothing in the description concerns sample size, non-response or wording.

**A1019.** C. 1, 2 = event occurs
<!-- id: vce-spec12-sr-5 -->

Explanation: Two of the six equally likely faces give 2/6 = 1/3. Option B gives probability 1/2.

**A1020.** D. 3 to 9 = scores
<!-- id: vce-spec12-sr-6 -->

Explanation: Seven of the ten digits are needed: 3, 4, 5, 6, 7, 8, 9 is seven digits. Option A uses eight digits (80%), and option B uses six (60%).

**A1021.** A. gets closer to the true probability
<!-- id: vce-spec12-sr-7 -->

Explanation: More trials reduce random variation, so the estimate tends to lie closer to the true probability, though it need not equal it exactly.

**A1022.** B. 0.27
<!-- id: vce-spec12-sr-8 -->

Explanation: Relative frequency = 54/200 = 0.27. Option A divides by 100 instead of 200.

**A1023.** C. The mean height of all 600 students
<!-- id: vce-spec12-sr-9 -->

Explanation: A parameter describes the whole population (all 600 students). The other options are calculated from samples, so they are statistics.

**A1024.** D. 0.35
<!-- id: vce-spec12-sr-10 -->

Explanation: Total successes = 35 out of 100 trials, so 0.35. Option A is the mean number of successes per run, not a probability.

**A1025.** A. Number the students 1 to 80 and use a random number generator to select 5 different numbers
<!-- id: vce-spec12-sr-11 -->

Explanation: In a simple random sample every subset of 5 is equally likely, as with random number selection. Every 16th name is systematic, and the other two are not random.

**A1026.** B. 0.508, because it is based on many more trials
<!-- id: vce-spec12-sr-12 -->

Explanation: More trials give a more reliable relative frequency. Averaging the proportions equally (C) ignores that the second sample is 100 times bigger.

**A1027.** The mean of all 8000 residents (unknown) is the parameter, and 34 minutes is the statistic. [1] The statistic is calculated from the sample and is used to estimate the parameter. [1]
<!-- id: vce-spec12-sr-13 -->

Explanation: First mark: correctly label the population mean as the parameter and 34 minutes as the statistic. Second mark: the statistic estimates the parameter. Swapping the two terms loses both marks.

**A1028.** The sampling fraction is 60/600 = 1/10. [1] Year 10: 24, Year 11: 18, Year 12: 18. [1]
<!-- id: vce-spec12-sr-14 -->

Explanation: First mark: the sampling fraction 1/10. Second mark: 24, 18 and 18. Splitting the 60 equally (20 each) ignores the different year sizes.

**A1029.** Let digits 0 to 7 represent germination and 8, 9 represent failure. [1] Generate 5 digits per trial, count trials with exactly 4 germinating, and divide by the total number of trials. [1]
<!-- id: vce-spec12-sr-15 -->

Explanation: First mark: assign 8 of the 10 digits to germination. Second mark: describe a trial of 5 digits, counting and dividing by the number of trials. Assigning 0–8 gives a probability of 0.9.

**A1030.** Sum = 30. [1] Mean = 30/10 = 3 boxes. [1] Runs with 2 or fewer boxes: 2, 1, 1, 2, 1, which is 5 of 10, so 0.5. [1]
<!-- id: vce-spec12-sr-16 -->

Explanation: One mark for the sum 30, one for the mean of 3, and one for 5 of 10 runs giving 0.5. Counting only runs equal to 2 misses the runs of 1.

**A1031.** Selection bias (a self-selected, voluntary response sample). [1] Callers are those with strong opinions or who listen to the station, so they do not represent all residents. [1] Use a simple random sample of residents from the electoral roll (or a stratified sample). [1]
<!-- id: vce-spec12-sr-17 -->

Explanation: One mark for naming selection or self-selection bias, one for explaining why callers aren't representative, and one for a random sampling method. Suggesting more callers doesn't remove the bias.

**A1032.** The 2000-trial simulation is closer: |0.317 − 0.333| ≈ 0.016 compared with |0.36 − 0.333| ≈ 0.027. [1] More trials reduce random variation, so the estimate tends to be closer to the true probability. [1] This is a tendency only; a small simulation can happen to be close and a large one can still deviate. [1]
<!-- id: vce-spec12-sr-18 -->

Explanation: One mark for showing the larger simulation is closer, one for more trials reducing variation, and one for noting this is a tendency, not a guarantee. Saying the 2000-trial result is exact overstates it.

**A1033.** Let digit 1 represent a correct guess and 2, 3, 4 incorrect. [1] Generate 5 digits per trial and count the 1s. [1] Trials with at least 2 correct: 2, 3, 2, which is 3 trials. [1] Estimate 3/10 = 0.3. [1]
<!-- id: vce-spec12-sr-19 -->

Explanation: One mark each for the digit assignment, the trial design, counting 3 trials with at least 2 correct, and 0.3. Counting trials with exactly 2 correct misses the trial with 3.

**A1034.** D. a simple random sample
<!-- id: vce-spec12-sr-20 -->

Explanation: Every group of 20 employees is equally likely to be chosen because the 20 numbers are selected randomly from the whole list, so this is a simple random sample. The tempting choice of a stratified sample would require the employees to be first divided into groups such as departments and sampled separately.

**A1035.** D. random variation means different runs of 50 trials give slightly different relative frequencies
<!-- id: vce-spec12-sr-21 -->

Explanation: An estimate from 50 trials varies randomly about the true probability, so 0.46 is a plausible result that does not show any fault. The tempting claim that the simulation must be wrong confuses the long-run probability with the outcome of a single small run.

**A1036.** B. Surveying people leaving a fitness centre about how often they exercise
<!-- id: vce-spec12-sr-22 -->

Explanation: People leaving a fitness centre are more likely to exercise regularly than the general population, so the sample over-represents frequent exercisers. The other three methods give every member of the population a fair chance of selection, so the tempting option of the systematic sample is not biased when the list has no pattern matching the step size.

**A1037.** A population parameter is a numerical value that describes an entire population, for example the mean height of all 800 students in a school. [1] A sample statistic is a value calculated from a sample, for example the mean height of 50 randomly selected students; this statistic is used to estimate the population parameter. [1]
<!-- id: vce-spec12-sr-23 -->

Explanation: One mark for correctly defining each term, and one for a clear example that shows the statistic estimating the parameter.

**A1038.** Assign the digits 0 to 7 to a score and the digits 8 or 9 to a miss, so that 8 of the 10 equally likely digits represent a score, matching probability 0.8. [1] For each simulation, read 20 random digits and count how many are scores (0 to 7). [1] Repeat for 10 simulations and record how many of the 10 runs have 16 or more scores; divide that count by 10 to estimate the probability of scoring at least 16 out of 20. [1]
<!-- id: vce-spec12-sr-24 -->

Explanation: Marks for a digit assignment that gives probability 0.8, for simulating 20 throws by reading 20 digits and counting scores, and for estimating the probability as the proportion of the 10 runs with at least 16 scores.

**A1039.** Sum = 36. [1] Mean = 36/8 = 4.5 boxes. [1] More than 4 boxes in the runs 5, 7, 6, which is 3 of 8, so 0.375. [1] Run many more trials, since 8 is small and the estimates vary a lot. [1]
<!-- id: vce-spec12-sr-c1 -->

Explanation: One mark each for the sum 36, the mean 4.5, the probability 0.375, and suggesting more trials. Counting runs of 4 or more instead of more than 4 gives the wrong probability.

#### Distribution of sample means

**A1040.** A. 2
<!-- id: vce-spec12-sm-1 -->

Explanation: sd(x̄) = σ/√n = 12/√36 = 12/6 = 2. The value 6 is √n, not the standard deviation, and 12 ignores the sample size.

**A1041.** B. 80
<!-- id: vce-spec12-sm-2 -->

Explanation: E(x̄) = μ = 80, regardless of the sample size. Option C is the standard deviation 15/5.

**A1042.** C. is halved
<!-- id: vce-spec12-sm-3 -->

Explanation: sd(x̄) = σ/√n, so multiplying n by 4 divides sd by √4 = 2. Option A forgets the square root.

**A1043.** D. 1.5
<!-- id: vce-spec12-sm-4 -->

Explanation: n has been multiplied by 4, so sd is halved: 1.5. Option A divides by 4 instead of 2.

**A1044.** B. 0.95
<!-- id: vce-spec12-sm-5 -->

Explanation: sd(x̄) = 20/10 = 2, and 96 and 104 are 2 standard deviations either side of 100, so about 0.95.

**A1045.** C. 0.025
<!-- id: vce-spec12-sm-6 -->

Explanation: sd(x̄) = 2 and 54 is 2 sd above the mean. Using the 95% rule, the upper tail is 0.025. Option A forgets the symmetric split of the two tails.

**A1046.** D. normal with mean μ and standard deviation σ/√n
<!-- id: vce-spec12-sm-7 -->

Explanation: By the central limit theorem, for large n the sample mean is approximately normal with mean μ and sd σ/√n, whatever the population shape.

**A1047.** A. mean 60 and standard deviation 2
<!-- id: vce-spec12-sm-8 -->

Explanation: The mean is μ = 60 and sd = 6/√9 = 2. Option B ignores the sample size.

**A1048.** C. 0.84
<!-- id: vce-spec12-sm-9 -->

Explanation: sd(x̄) = 3, so 117 is 1 sd below the mean and P = 0.5 + 0.34 = 0.84. Option A forgets the half above the mean.

**A1049.** D. 0.79
<!-- id: vce-spec12-sm-10 -->

Explanation: σ/√n = 5/√40 ≈ 0.79. Option A is the population sd, and option B divides by n instead of √n.

**A1050.** A. 144
<!-- id: vce-spec12-sm-11 -->

Explanation: sd(x̄) = 24/√n = 2 gives √n = 12, so n = 144. The option 12 is √n, not n.

**A1051.** B. 0.16
<!-- id: vce-spec12-sm-12 -->

Explanation: sd(x̄) = 4, so 496 is 1 sd below the mean, and P = (1 − 0.68)/2 = 0.16. Option A is both tails.

**A1052.** E(x̄) = μ = 45. [1] sd(x̄) = 16/√64 = 2. [1]
<!-- id: vce-spec12-sm-13 -->

Explanation: First mark: E(x̄) = 45. Second mark: sd(x̄) = 16/√64 = 2. Dividing by 64 instead of √64 gives 0.25.

**A1053.** n = 16: 30/4 = 7.5; n = 64: 30/8 = 3.75. [1] The standard deviation of the sample mean is halved. [1]
<!-- id: vce-spec12-sm-14 -->

Explanation: First mark: both standard deviations, 7.5 and 3.75. Second mark: quadrupling n halves sd(x̄). Saying it quarters the spread forgets the square root.

**A1054.** sd(x̄) = 12/6 = 2. [1] 71 and 79 are 2 standard deviations either side of 75. [1] Probability ≈ 0.95. [1]
<!-- id: vce-spec12-sm-15 -->

Explanation: One mark for sd(x̄) = 2, one for recognising ±2 standard deviations, and one for about 0.95. Using the population sd of 12 instead gives about 0.26.

**A1055.** x̄ is normal with mean 30. [1] sd(x̄) = 6/3 = 2. [1] 34 is 2 sd above the mean, so P ≈ 0.025. [1]
<!-- id: vce-spec12-sm-16 -->

Explanation: One mark for x̄ being normal with mean 30, one for sd(x̄) = 2, and one for P ≈ 0.025. Giving 0.05 uses both tails instead of one.

**A1056.** sd(x̄) = 1.5/10 = 0.15. [1] 3.5 = 3.2 + 2(0.15), so P ≈ 0.025. [1] The sample size is large, so x̄ is approximately normal even though the population is skewed. [1]
<!-- id: vce-spec12-sm-17 -->

Explanation: One mark for sd(x̄) = 0.15, one for P ≈ 0.025, and one for the large sample justifying normality despite skew. Saying the population is normal misreads the question.

**A1057.** σ/√n = 20/5 = 4, consistent. [1] For n = 100: 20/10 = 2. [1] Both distributions of sample means are centred at the population mean μ. [1]
<!-- id: vce-spec12-sm-18 -->

Explanation: One mark for showing 20/5 = 4 matches, one for predicting 2 for n = 100, and one for both being centred at μ. Predicting 1 (dividing by 100 instead of √100) is the usual error.

**A1058.** About 95% lies within 2 standard deviations of the mean. [1] So 2 sd(x̄) = 1, giving sd(x̄) = 0.5. [1] 10/√n = 0.5, so √n = 20. [1] n = 400. [1]
<!-- id: vce-spec12-sm-19 -->

Explanation: One mark each: about 95% within 2 sd, 2 sd(x̄) = 1, 10/√n = 0.5, and n = 400. Setting sd(x̄) = 1 instead gives n = 100.

**A1059.** D. 0.84
<!-- id: vce-spec12-sm-20 -->

Explanation: The standard deviation of x̄ is 18/6 = 3, so 63 is one standard deviation above the mean 60; by the 68–95–99.7% rule about 68% of sample means lie within one standard deviation of the mean, leaving about 16% above 63, so P(x̄ < 63) ≈ 0.84. The tempting answer 0.16 is P(x̄ > 63).

**A1060.** B. 200
<!-- id: vce-spec12-sm-21 -->

Explanation: The distribution of x̄ is always centred on the population mean, so its mean is E(x̄) = μ = 200. The tempting answer 40 divides the mean by √n, but only the standard deviation is divided by √n.

**A1061.** C. 64
<!-- id: vce-spec12-sm-22 -->

Explanation: Solving 16/√n = 2 gives √n = 8, so n = 64. The tempting answer 8 comes from stopping at √n = 8 instead of squaring to find n.

**A1062.** When samples are large, the distribution of the sample mean becomes approximately normal with mean μ and standard deviation σ/√n, regardless of the shape of the population distribution. [1] This result is called the central limit theorem. [1]
<!-- id: vce-spec12-sm-23 -->

Explanation: One mark for stating the approximate normality with the correct mean and standard deviation for large n, and one for naming the central limit theorem.

**A1063.** Because the population is normally distributed, the sample mean x̄ is also normally distributed with mean 150 g. [1] Its standard deviation is 12/√9 = 4 g. [1] The value 154 is one standard deviation above the mean, so P(x̄ > 154) = 0.16 (about 16%). [1]
<!-- id: vce-spec12-sm-24 -->

Explanation: Marks for stating that x̄ is normal with the same mean, for the standard deviation 4 g, and for using the 68–95–99.7% rule to obtain the upper tail of 0.16.

**A1064.** sd(x̄) = 6/6 = 1. [1] 9 is 1 sd below the mean and 13 is 3 sd above, so z-values −1 and 3. [1] P(−1 < z < 0) = 0.34 and P(0 < z < 3) = 0.997/2 = 0.4985. [1] Total ≈ 0.8385, about 0.84. [1]
<!-- id: vce-spec12-sm-c1 -->

Explanation: One mark each for sd(x̄) = 1, the z-values −1 and 3, the two half-probabilities 0.34 and 0.4985, and the total of about 0.84. Treating the interval as symmetric is the common error.

#### Discrete random variables and sums

**A1065.** B. 1.1
<!-- id: vce-spec12-discrete-random-variables-and-sums-1 -->

Explanation: E(X) = 0 × 0.2 + 1 × 0.5 + 2 × 0.3 = 1.1.

**A1066.** D. 0.49
<!-- id: vce-spec12-discrete-random-variables-and-sums-2 -->

Explanation: E(X²) = 0.5 + 4 × 0.3 = 1.7. Var(X) = 1.7 − 1.1² = 0.49. The standard deviation is 0.7.

**A1067.** D. Var(2X) = 20 and Var(X₁ + X₂) = 10
<!-- id: vce-spec12-discrete-random-variables-and-sums-3 -->

Explanation: Var(aX) = a²Var(X), so Var(2X) = 4 × 5. For independent variables, the variances add: 5 + 5.

**A1068.** C. 7
<!-- id: vce-spec12-discrete-random-variables-and-sums-4 -->

Explanation: 2X is one score doubled, so it is always even. X₁ + X₂ can be any whole number from 2 to 12.

**A1069.** D. mean 100, standard deviation 15
<!-- id: vce-spec12-discrete-random-variables-and-sums-5 -->

Explanation: The mean is 25 × 4 = 100. The variance is 25 × 9 = 225, so the standard deviation is 15.

**A1070.** A. A high value of one is often offset by a lower value of the other
<!-- id: vce-spec12-discrete-random-variables-and-sums-6 -->

Explanation: With 2X, an extreme value of X is doubled every time. With a sum, both must be extreme together.

**A1071.** X₁ + X₂ = 2 for (0, 2), (2, 0) and (1, 1). The probability is 0.2 × 0.3 + 0.3 × 0.2 + 0.5² = 0.37. Pr(2X = 2) = Pr(X = 1) = 0.5. So the two distributions are different, even though both have mean 2.2.
<!-- id: vce-spec12-discrete-random-variables-and-sums-7 -->

Explanation: List every pair of values that gives the sum.

**A1072.** a + b = 0.6 and a + 0.8 + 5b = 2.6, so a + 5b = 1.8. Subtracting gives 4b = 1.2, so b = 0.3 and a = 0.3.
<!-- id: vce-spec12-discrete-random-variables-and-sums-8 -->

Explanation: The probabilities add to 1, which gives the first equation.

**A1073.** The expected prize is 100 × 0.01 + 20 × 0.05 = 1 + 1 = $2. The expected gain is 2 − 5 = −$3. Over a large number of tickets, a buyer would lose about $3 per ticket on average.
<!-- id: vce-spec12-discrete-random-variables-and-sums-9 -->

Explanation: The gain from one ticket can only be −$5, $15 or $95, and never −$3.

**A1074.** E(X) = 3.5. (a) The mean is 7, and the variance is 4 × 35/12 = 35/3. (b) The mean is 7, and the variance is 2 × 35/12 = 35/6.
<!-- id: vce-spec12-discrete-random-variables-and-sums-10 -->

Explanation: The means are the same, but the variance of 2X is twice as large.

**A1075.** Let S = X₁ + X₂ + … + Xₙ. Then E(S) = nμ and Var(S) = nσ². The sample mean is S/n. So its mean is nμ/n = μ. Its variance is (1/n²) × nσ² = σ²/n, so its standard deviation is σ/√n.
<!-- id: vce-spec12-discrete-random-variables-and-sums-c1 -->

Explanation: This is why larger samples give sample means that vary less.

### Challenge questions

#### Challenge set

**A1076.** B. p ∧ ¬q
<!-- id: vce-spec12-challenge-1 -->

Explanation: p ⇒ q is equivalent to ¬p ∨ q, so by De Morgan its negation is p ∧ ¬q. The tempting ¬p ∨ q is the implication itself, not its negation.

**A1077.** D. If x and y are both rational, then x + y is rational.
<!-- id: vce-spec12-challenge-2 -->

Explanation: The contrapositive of P ⇒ Q is ¬Q ⇒ ¬P. Here ¬Q is "x and y are both rational" and ¬P is "x + y is rational", and this is easy to prove because rationals are closed under addition. The first option is not even true (√2 + (−√2) = 0).

**A1078.** The terms are 6, 6 + 2d and 6 + 6d, so (6 + 2d)² = 6(6 + 6d). [1] Expanding: 36 + 24d + 4d² = 36 + 36d, so 4d² − 12d = 0 and 4d(d − 3) = 0. [1] Since d ≠ 0, d = 3, giving terms 6, 12, 24 and common ratio 2. [1]
<!-- id: vce-spec12-challenge-3 -->

Explanation: One mark for the geometric condition (6 + 2d)² = 6(6 + 6d), one for reducing to 4d(d − 3) = 0, and one for d = 3 with ratio 2. Keeping d = 0 ignores the 'non-zero' condition.

**A1079.** A. −5376
<!-- id: vce-spec12-challenge-4 -->

Explanation: The general term is C(9, k)(2x)⁹⁻ᵏ(−1/x)ᵏ, which has power x⁹⁻²ᵏ. For x³, k = 3, giving C(9, 3) × 2⁶ × (−1)³ = 84 × 64 × (−1) = −5376. Forgetting the (−1)³ gives the tempting 5376.

**A1080.** A has no inverse when det A = k(k + 1) − 6 = 0. [1] Then k² + k − 6 = (k + 3)(k − 2) = 0, so k = 2 or k = −3. [1] When k = 1, A = [1 2; 3 2] and det A = 2 − 6 = −4, so A⁻¹ = (1/−4)[2 −2; −3 1] = [−1/2 1/2; 3/4 −1/4]. [1]
<!-- id: vce-spec12-challenge-5 -->

Explanation: One mark for setting det A = 0, one for k = 2 or −3, and one for A⁻¹ at k = 1. Forgetting to divide by the negative determinant gives every entry the wrong sign.

**A1081.** C. −24/25
<!-- id: vce-spec12-challenge-6 -->

Explanation: θ is in the second quadrant, so cos θ = −4/5. Then sin 2θ = 2 sin θ cos θ = 2 × (3/5) × (−4/5) = −24/25. Taking cos θ = +4/5 gives the tempting 24/25.

**A1082.** B. −½i + ½j
<!-- id: vce-spec12-challenge-7 -->

Explanation: a · b = 6 − 8 = −2 and |b|² = 8, so the resolute is (−2/8)(2i − 2j) = −¼(2i − 2j) = −½i + ½j. The first option has the wrong sign: a · b is negative.

**A1083.** D. 16 + 16√3 i
<!-- id: vce-spec12-challenge-8 -->

Explanation: z = 2 cis(−π/3), so z⁵ = 32 cis(−5π/3) = 32 cis(π/3) = 32(1/2 + (√3/2)i) = 16 + 16√3 i. Using Arg z = +π/3 gives the conjugate, 16 − 16√3 i.

**A1084.** C. (−1, 1) and (5, 1)
<!-- id: vce-spec12-challenge-9 -->

Explanation: Completing the square: 4(x − 2)² − 9(y − 1)² = 36, so (x − 2)²/9 − (y − 1)²/4 = 1. The centre is (2, 1) and a = 3 along the x direction, so the vertices are (2 ± 3, 1) = (−1, 1) and (5, 1). The first option uses b = 2 in the vertical direction.

**A1085.** A. 64
<!-- id: vce-spec12-challenge-10 -->

Explanation: The standard deviation of the sample mean is 12/√n ≤ 1.5, so √n ≥ 8 and n ≥ 64. Answering 8 forgets that it is √n that must be at least 8.

### Exam-style questions (mixed topics)

**A1086.** Complex numbers: arithmetic, polar form and a cubic
<!-- id: vce-spec12-x1 -->
*Multi-part question · 10 marks*

**a.** \(\dfrac{1-\sqrt{3}}{4} + \dfrac{1+\sqrt{3}}{4}\,i\) *(2 marks)*

1. Multiply top and bottom by \(\overline{w} = 2 + 2i\): the denominator is \((2-2i)(2+2i) = 8\) and the numerator is \((1+\sqrt{3}i)(2+2i) = 2 + 2i + 2\sqrt{3}i - 2\sqrt{3}\). *(1 mark)*
2. \(\dfrac{(2-2\sqrt{3}) + (2+2\sqrt{3})i}{8} = \dfrac{1-\sqrt{3}}{4} + \dfrac{1+\sqrt{3}}{4}\,i\). *(1 mark)*

Common mistake: Multiplying by \(w\) instead of its conjugate \(\overline{w}\), which leaves a complex denominator.

Topic: Complex arithmetic (vce-spec12-complex-arithmetic)

**b.** \(z = 2\,\mathrm{cis}\left(\dfrac{\pi}{3}\right)\), \(w = 2\sqrt{2}\,\mathrm{cis}\left(-\dfrac{\pi}{4}\right)\) *(2 marks)*

1. \(|z| = \sqrt{1+3} = 2\) and \(\tan\theta = \sqrt{3}\) in the first quadrant, so \(\mathrm{Arg}\,z = \dfrac{\pi}{3}\). *(1 mark)*
2. \(|w| = \sqrt{4+4} = 2\sqrt{2}\) and \(w\) is in the fourth quadrant with \(\tan\theta = -1\), so \(\mathrm{Arg}\,w = -\dfrac{\pi}{4}\). *(1 mark)*

Common mistake: Giving \(\mathrm{Arg}\,w = \dfrac{3\pi}{4}\) or \(\dfrac{7\pi}{4}\). Check the quadrant: \(w\) has a positive real part and a negative imaginary part.

Topic: Argand diagram and polar form (vce-spec12-argand-diagram-and-polar-form)

**c.** \(\dfrac{z}{w} = \dfrac{1}{\sqrt{2}}\,\mathrm{cis}\left(\dfrac{7\pi}{12}\right)\); equating real parts gives \(\cos\dfrac{7\pi}{12} = \dfrac{\sqrt{2}-\sqrt{6}}{4}\) *(2 marks)*

1. Divide moduli and subtract arguments: \(\dfrac{z}{w} = \dfrac{2}{2\sqrt{2}}\,\mathrm{cis}\left(\dfrac{\pi}{3} + \dfrac{\pi}{4}\right) = \dfrac{1}{\sqrt{2}}\,\mathrm{cis}\left(\dfrac{7\pi}{12}\right)\). *(1 mark)*
2. Real parts: \(\dfrac{1}{\sqrt{2}}\cos\dfrac{7\pi}{12} = \dfrac{1-\sqrt{3}}{4}\), so \(\cos\dfrac{7\pi}{12} = \dfrac{\sqrt{2}(1-\sqrt{3})}{4} = \dfrac{\sqrt{2}-\sqrt{6}}{4}\). *(1 mark)*

Common mistake: Adding the arguments for a quotient. Dividing complex numbers subtracts arguments, and \(\pi/3 - (-\pi/4)\) is what produces \(7\pi/12\).

Topic: Argand diagram and polar form (vce-spec12-argand-diagram-and-polar-form)

**d.** \(P(z) = 0\); the other root is \(1 - \sqrt{3}\,i\) *(2 marks)*

1. \(z^2 = 1 + 2\sqrt{3}i - 3 = -2 + 2\sqrt{3}i\), so \(P(z) = (-2 + 2\sqrt{3}i) - (2 + 2\sqrt{3}i) + 4 = 0\). *(1 mark)*
2. \(P\) has real coefficients, so non-real roots occur in conjugate pairs and the other root is \(\overline{z} = 1 - \sqrt{3}\,i\). *(1 mark)*

Common mistake: Using \(-z\) rather than \(\overline{z}\) as the other root. The conjugate pair theorem needs real coefficients, which holds here.

Topic: Solving equations over C (vce-spec12-solving-equations-over-c)

**e.** \(z = -2\) or \(z = 1 \pm \sqrt{3}\,i\) *(2 marks)*

1. \(z^3 + 8 = (z+2)(z^2 - 2z + 4)\). *(1 mark)*
2. \(z + 2 = 0\) gives \(z = -2\); the quadratic factor has roots \(1 \pm \sqrt{3}\,i\) from part d. *(1 mark)*

Common mistake: Giving only the two non-real roots. A cubic has three roots, and the real root \(-2\) is also needed.

Topic: Solving equations over C (vce-spec12-solving-equations-over-c)

**A1087.** A rhombus and its diagonals
<!-- id: vce-spec12-x2 -->
*Multi-part question · 10 marks*

**a.** \(\overrightarrow{OB} = 9\mathbf{i} + 3\mathbf{j}\); \(|\mathbf{a}| = |\mathbf{c}| = 5\) *(2 marks)*

1. In a parallelogram \(\overrightarrow{OB} = \mathbf{a} + \mathbf{c} = 9\mathbf{i} + 3\mathbf{j}\). *(1 mark)*
2. \(|\mathbf{a}| = \sqrt{16+9} = 5 = |\mathbf{c}|\), so adjacent sides are equal and the parallelogram is a rhombus. *(1 mark)*

Common mistake: Writing \(\overrightarrow{OB} = \mathbf{a} - \mathbf{c}\). That is a diagonal in the other direction, \(\overrightarrow{CA}\).

Topic: Vector operations (vce-spec12-vector-operations)

**b.** \(\cos\theta = \dfrac{4}{5}\) *(2 marks)*

1. \(\mathbf{a}\cdot\mathbf{c} = 4 \times 5 + 3 \times 0 = 20\). *(1 mark)*
2. \(\cos\theta = \dfrac{\mathbf{a}\cdot\mathbf{c}}{|\mathbf{a}||\mathbf{c}|} = \dfrac{20}{5 \times 5} = \dfrac{4}{5}\). *(1 mark)*

Common mistake: Forgetting to divide by both magnitudes, which gives \(\cos\theta = 20\).

Topic: Scalar product and projections (vce-spec12-scalar-product-and-projections)

**c.** \(4\mathbf{i}\) *(2 marks)*

1. Scalar resolute \(\dfrac{\mathbf{a}\cdot\mathbf{c}}{|\mathbf{c}|} = \dfrac{20}{5} = 4\). *(1 mark)*
2. Multiply by the unit vector \(\hat{\mathbf{c}} = \mathbf{i}\): the vector resolute is \(4\mathbf{i}\). *(1 mark)*

Common mistake: Stopping at the scalar resolute 4. A vector resolute must be a vector, parallel to \(\mathbf{c}\).

Topic: Scalar product and projections (vce-spec12-scalar-product-and-projections)

**d.** \(\overrightarrow{OB}\cdot\overrightarrow{AC} = 0\) *(2 marks)*

1. \(\overrightarrow{AC} = \mathbf{c} - \mathbf{a} = \mathbf{i} - 3\mathbf{j}\), so \(\overrightarrow{OB}\cdot\overrightarrow{AC} = (\mathbf{a}+\mathbf{c})\cdot(\mathbf{c}-\mathbf{a})\). *(1 mark)*
2. \(= |\mathbf{c}|^2 - |\mathbf{a}|^2 = 25 - 25 = 0\) (check: \(9 \times 1 + 3 \times (-3) = 0\)), so the diagonals are perpendicular. *(1 mark)*

Common mistake: Checking one numerical example only. The general step \((\mathbf{a}+\mathbf{c})\cdot(\mathbf{c}-\mathbf{a}) = |\mathbf{c}|^2 - |\mathbf{a}|^2 = 0\) shows why it works for any rhombus.

Topic: Vector geometry and proof (vce-spec12-vector-geometry-and-proof)

**e.** \(15\) square units *(2 marks)*

1. \(|\overrightarrow{OB}| = \sqrt{81+9} = 3\sqrt{10}\) and \(|\overrightarrow{AC}| = \sqrt{1+9} = \sqrt{10}\). *(1 mark)*
2. Area \(= \dfrac{1}{2}|\overrightarrow{OB}||\overrightarrow{AC}| = \dfrac{1}{2} \times 3\sqrt{10} \times \sqrt{10} = 15\). (Check: base 5 \(\times\) height 3.) *(1 mark)*

Common mistake: Leaving out the factor \(\dfrac{1}{2}\) when using the diagonals, which gives 30.

Topic: Vector geometry and proof (vce-spec12-vector-geometry-and-proof)

**A1088.** Logic, contrapositive and induction
<!-- id: vce-spec12-x3 -->
*Multi-part question · 10 marks*

**a.** Truth values (for \(pq\) = TT, TF, FT, FF): T, F, T, T, the same as \(p \Rightarrow q\) *(3 marks)*

1. \(p \lor q\) is T, T, T, F, so \(\neg(p\lor q)\) is F, F, F, T. *(1 mark)*
2. \(\neg(p\lor q)\lor q\) is F\(\lor\)T, F\(\lor\)F, F\(\lor\)T, T\(\lor\)F, that is T, F, T, T. *(1 mark)*
3. \(p \Rightarrow q\) is T, F, T, T in the same four rows, so the two statements are logically equivalent. *(1 mark)*

Common mistake: Taking \(p \Rightarrow q\) to be false when \(p\) is false. An implication is only false when \(p\) is true and \(q\) is false.

Topic: Propositional logic and truth tables (vce-spec12-propositional-logic-and-truth-tables)

**b.** If \(n\) is not divisible by 3, then \(n^2\) is not divisible by 3. *(1 mark)*

1. The contrapositive of \(P \Rightarrow Q\) is \(\neg Q \Rightarrow \neg P\): “If \(n\) is not divisible by 3, then \(n^2\) is not divisible by 3.” *(1 mark)*

Common mistake: Writing the converse, “If \(n\) is divisible by 3 then \(n^2\) is divisible by 3”, or only negating one of the two statements.

Topic: Proof by contrapositive and contradiction (vce-spec12-contrapositive-and-contradiction)

**c.** \(n^2\) leaves remainder 1 when \(n\) is not a multiple of 3, so it is not divisible by 3 *(2 marks)*

1. If \(n\) is not divisible by 3, then \(n = 3k + 1\) or \(n = 3k + 2\) for some integer \(k\). *(1 mark)*
2. \((3k\pm1)^2 = 9k^2 \pm 6k + 1 = 3(3k^2 \pm 2k) + 1\) (for \(3k+2 = 3(k+1) - 1\), use \(k+1\) in place of \(k\)), which leaves remainder 1, so \(n^2\) is not divisible by 3. Since the contrapositive is true, the original statement is true. *(1 mark)*

Common mistake: Testing a few values such as \(n = 1, 2, 4\). Examples do not prove a statement for all integers.

Topic: Proof by contrapositive and contradiction (vce-spec12-contrapositive-and-contradiction)

**d.** For \(n = 1\): LHS \(= 2\) and RHS \(= \dfrac{1\times2\times3}{3} = 2\) *(1 mark)*

1. For \(n = 1\): LHS \(= 1 \times 2 = 2\) and RHS \(= \dfrac{1\times 2\times 3}{3} = 2\), so the statement is true for \(n = 1\). *(1 mark)*

Common mistake: Checking only that the formula looks right in general. The base case must be a specific value of \(n\) that is evaluated on both sides.

Topic: Mathematical induction (vce-spec12-mathematical-induction)

**e.** If the statement holds for \(n = k\) then it holds for \(n = k+1\); by induction it holds for all \(n \ge 1\) *(3 marks)*

1. Assume the statement is true for \(n = k\): \(\sum_{r=1}^{k} r(r+1) = \dfrac{k(k+1)(k+2)}{3}\). *(1 mark)*
2. For \(n = k+1\), add the next term: \(\dfrac{k(k+1)(k+2)}{3} + (k+1)(k+2) = (k+1)(k+2)\left(\dfrac{k}{3} + 1\right) = \dfrac{(k+1)(k+2)(k+3)}{3}\), which is the formula with \(n = k+1\). *(1 mark)*
3. The statement is true for \(n = 1\) and, if true for \(n = k\), is true for \(n = k+1\). By mathematical induction it is true for all positive integers \(n\). *(1 mark)*

Common mistake: Adding \(k(k+1)\) instead of the \((k+1)\)th term \((k+1)(k+2)\).

Topic: Mathematical induction (vce-spec12-mathematical-induction)

**A1089.** A fish farm, a committee and divisibility
<!-- id: vce-spec12-x4 -->
*Multi-part question · 10 marks*

**a.** \(P_{n+1} = 1.2P_n - 150\); \(P_1 = 1050\), \(P_2 = 1110\) *(1 mark)*

1. \(P_{n+1} = 1.2P_n - 150\), so \(P_1 = 1200 - 150 = 1050\) and \(P_2 = 1260 - 150 = 1110\). *(1 mark)*

Common mistake: Taking 20% of the original 1000 each year instead of 20% of the current population.

Topic: Sequences, series and recurrence relations (vce-spec12-sequences-and-series)

**b.** Proved by showing \(P_n - 750\) is geometric *(2 marks)*

1. \(P_{n+1} - 750 = 1.2P_n - 900 = 1.2(P_n - 750)\), so \(P_n - 750\) is geometric with ratio 1.2. *(1 mark)*
2. \(P_0 - 750 = 250\), so \(P_n - 750 = 250(1.2)^n\) and \(P_n = 750 + 250(1.2)^n\). (Check: \(P_1 = 750 + 300 = 1050\).) *(1 mark)*

Common mistake: Treating \(P_n\) itself as geometric. The \(-150\) shifts the sequence, so it is \(P_n - 750\) that has a constant ratio.

Topic: Sequences, series and recurrence relations (vce-spec12-sequences-and-series)

**c.** Year 13 *(2 marks)*

1. Solve \(750 + 250(1.2)^n > 3000\): \((1.2)^n > 9\), so \(n > \dfrac{\ln 9}{\ln 1.2} \approx 12.05\). *(1 mark)*
2. Check: \(P_{12} \approx 2979 < 3000\) and \(P_{13} \approx 3425 > 3000\), so \(n = 13\). *(1 mark)*

Common mistake: Rounding 12.05 down to 12. The population must exceed 3000, so \(n\) must be the next whole number.

Topic: Sequences, series and recurrence relations (vce-spec12-sequences-and-series)

**d.** \(315\) *(2 marks)*

1. Total committees \(\binom{11}{4} = 330\); committees with no women (all men) \(\binom{6}{4} = 15\). *(1 mark)*
2. At least one woman: \(330 - 15 = 315\). *(1 mark)*

Common mistake: Counting \(\binom{5}{1}\binom{10}{3}\), which counts committees with more than one woman several times.

Topic: Combinations and the binomial theorem (vce-spec12-combinations-and-the-binomial-theorem)

**e.** \(74\) *(3 marks)*

1. Singles: \(\lfloor 200/4\rfloor = 50\), \(\lfloor 200/6\rfloor = 33\), \(\lfloor 200/10\rfloor = 20\). *(1 mark)*
2. Pairs use the lowest common multiples: \(\mathrm{lcm}(4,6) = 12\) gives 16, \(\mathrm{lcm}(4,10) = 20\) gives 10, \(\mathrm{lcm}(6,10) = 30\) gives 6. All three: \(\mathrm{lcm} = 60\) gives 3. *(1 mark)*
3. \(50 + 33 + 20 - 16 - 10 - 6 + 3 = 74\). *(1 mark)*

Common mistake: Using \(4 \times 6 = 24\) for the pair instead of the lowest common multiple 12, or forgetting to add back the triple overlap.

Topic: Pigeonhole principle and inclusion–exclusion (vce-spec12-pigeonhole-and-inclusion-exclusion)

**A1090.** Challenge: a composite transformation and an ellipse
<!-- id: vce-spec12-cx1 -->
*Multi-part question · 11 marks*

**a.** \(M = \begin{bmatrix} 0 & 3 \\ 2 & 0 \end{bmatrix}\) *(2 marks)*

1. A followed by R is the product \(M = RA\), with the first transformation on the right. *(1 mark)*
2. \(M = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix} = \begin{bmatrix} 0 & 3 \\ 2 & 0 \end{bmatrix}\). *(1 mark)*

Common mistake: Writing \(AR\) instead of \(RA\). Matrix multiplication is not commutative, and \(AR = \begin{bmatrix} 0 & 2 \\ 3 & 0 \end{bmatrix}\) is a different transformation.

Topic: Linear transformations of the plane (vce-spec12-linear-transformations-of-the-plane)

**b.** \(\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1\), an ellipse with centre \((0,0)\), semi-axes 3 (horizontal) and 2 (vertical) *(3 marks)*

1. \(\begin{bmatrix} x' \\ y' \end{bmatrix} = M\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3y \\ 2x \end{bmatrix}\), so \(x = \dfrac{y'}{2}\) and \(y = \dfrac{x'}{3}\). *(1 mark)*
2. Substitute into \(x^2 + y^2 = 1\): \(\dfrac{y'^2}{4} + \dfrac{x'^2}{9} = 1\). *(1 mark)*
3. The image is \(\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1\): an ellipse centred at the origin with \(x\)-intercepts \(\pm 3\) and \(y\)-intercepts \(\pm 2\). *(1 mark)*

Common mistake: Replacing \(x\) by \(2x\) and \(y\) by \(3y\) directly. To find the image equation, write the old coordinates in terms of the new ones.

Topic: Linear transformations of the plane (vce-spec12-linear-transformations-of-the-plane)

**c.** \(M^{-1} = \begin{bmatrix} 0 & \tfrac{1}{2} \\ \tfrac{1}{3} & 0 \end{bmatrix}\); the point is \((-2, 2)\) *(3 marks)*

1. \(\det M = 0 \times 0 - 3 \times 2 = -6\). *(1 mark)*
2. \(M^{-1} = \dfrac{1}{-6}\begin{bmatrix} 0 & -3 \\ -2 & 0 \end{bmatrix} = \begin{bmatrix} 0 & \tfrac{1}{2} \\ \tfrac{1}{3} & 0 \end{bmatrix}\). *(1 mark)*
3. \(M^{-1}\begin{bmatrix} 6 \\ -4 \end{bmatrix} = \begin{bmatrix} -2 \\ 2 \end{bmatrix}\), so the point is \((-2, 2)\). (Check: \(T(-2,2) = (3 \times 2, 2 \times (-2)) = (6,-4)\).) *(1 mark)*

Common mistake: Swapping the diagonal entries rather than the off-diagonal ones. Here the diagonal entries are 0, so only the signs and the \(\dfrac{1}{\det}\) factor matter.

Topic: Matrix arithmetic and inverses (vce-spec12-matrix-arithmetic-and-inverses)

**d.** \(6\pi\) square units *(2 marks)*

1. The unit circle has area \(\pi\), and areas are multiplied by \(|\det M| = 6\). *(1 mark)*
2. Area \(= 6\pi\). (Check: ellipse area \(\pi ab = \pi \times 3 \times 2 = 6\pi\).) *(1 mark)*

Common mistake: Multiplying by \(\det M = -6\). The area scale factor is \(|\det M|\), since area cannot be negative.

Topic: Linear transformations of the plane (vce-spec12-linear-transformations-of-the-plane)

**e.** No: \(\det M < 0\), so orientation is reversed *(1 mark)*

1. \(\det M = -6 < 0\) (it contains a reflection), so \(T\) reverses orientation. *(1 mark)*

Common mistake: Saying orientation is preserved because the area scale factor is positive. The sign of \(\det M\) decides orientation.

Topic: Linear transformations of the plane (vce-spec12-linear-transformations-of-the-plane)

**A1091.** Challenge: a ship's voyage, bearings and a radar circle
<!-- id: vce-spec12-cx2 -->
*Multi-part question · 10 marks*

**a.** \(\angle PQR = 220^\circ - 110^\circ = 110^\circ\) *(1 mark)*

1. The bearing of \(P\) from \(Q\) is \(040^\circ + 180^\circ = 220^\circ\), and the bearing of \(R\) from \(Q\) is \(110^\circ\), so \(\angle PQR = 220^\circ - 110^\circ = 110^\circ\). *(1 mark)*

Common mistake: Using \(110^\circ - 40^\circ = 70^\circ\). The angle at \(Q\) is between the back-bearing to \(P\) and the bearing to \(R\).

Topic: Sine and cosine rules (vce-spec12-sine-and-cosine-rules)

**b.** \(17.3\) km *(2 marks)*

1. Cosine rule: \(PR^2 = 12^2 + 9^2 - 2(12)(9)\cos 110^\circ\). *(1 mark)*
2. \(PR^2 \approx 144 + 81 + 73.88 = 298.88\), so \(PR \approx 17.3\) km. *(1 mark)*

Common mistake: Forgetting that \(\cos 110^\circ\) is negative, so the last term is added.

Topic: Sine and cosine rules (vce-spec12-sine-and-cosine-rules)

**c.** \(069^\circ\) *(3 marks)*

1. Sine rule: \(\dfrac{\sin \angle QPR}{9} = \dfrac{\sin 110^\circ}{17.288}\), so \(\sin\angle QPR \approx 0.489\). *(1 mark)*
2. \(\angle QPR \approx 29.3^\circ\) (acute, as the side opposite is the shorter of \(QR\) and \(PQ\) and \(\angle Q\) is obtuse). *(1 mark)*
3. Bearing of \(R\) from \(P\) is \(40^\circ + 29.3^\circ \approx 069^\circ\). *(1 mark)*

Common mistake: Giving \(29^\circ\) as the bearing. The angle \(QPR\) is measured from \(PQ\), so it must be added to the bearing of \(PQ\).

Topic: Sine and cosine rules (vce-spec12-sine-and-cosine-rules)

**d.** \(d^2 = x^2 + y^2 = 36t^2 + 144t\cos 70^\circ + 144\) *(2 marks)*

1. \(d^2 = x^2 + y^2 = 144(\sin^2 40^\circ + \cos^2 40^\circ) + 36t^2(\sin^2 110^\circ + \cos^2 110^\circ) + 144t(\sin 40^\circ\sin 110^\circ + \cos 40^\circ\cos 110^\circ)\). *(1 mark)*
2. The brackets are 1, 1 and \(\cos(110^\circ - 40^\circ) = \cos 70^\circ\), so \(d^2 = 144 + 36t^2 + 144t\cos 70^\circ\). *(1 mark)*

Common mistake: Writing the cross term as \(\sin 40^\circ\sin 110^\circ - \cos 40^\circ\cos 110^\circ\). The compound-angle identity is \(\cos(A - B) = \cos A\cos B + \sin A\sin B\).

Topic: Parametric equations (vce-spec12-parametric-equations)

**e.** About 58 minutes after leaving \(Q\) *(2 marks)*

1. Solve \(d^2 = 225\): \(36t^2 + 49.25t - 81 = 0\) (using \(144\cos 70^\circ \approx 49.25\)). *(1 mark)*
2. \(t = \dfrac{-49.25 + \sqrt{49.25^2 + 4(36)(81)}}{72} \approx 0.965\) h, which is within \(0 \le t \le 1.5\); \(0.965 \times 60 \approx 58\) minutes. *(1 mark)*

Common mistake: Giving the negative root of the quadratic, or leaving the answer as 0.965 without converting to minutes.

Topic: Polar coordinates and curves (vce-spec12-polar-coordinates-and-curves)

## VCE Units 3 & 4

### Logic & proof

#### Statements, quantifiers and counterexamples

**A1092.** A. If n² is even, then n is even.
<!-- id: specialist-1-1-1 -->

Explanation: The converse of P ⇒ Q is Q ⇒ P, so the hypothesis and conclusion swap places.

**A1093.** B. If x² ≤ 4, then x ≤ 2.
<!-- id: specialist-1-1-2 -->

Explanation: The contrapositive of P ⇒ Q is ¬Q ⇒ ¬P; the negation of x² > 4 is x² ≤ 4 and the negation of x > 2 is x ≤ 2.

**A1094.** C. It rains and the match is not cancelled.
<!-- id: specialist-1-1-3 -->

Explanation: ¬(P ⇒ Q) is equivalent to P ∧ ¬Q: the implication fails only when the hypothesis holds and the conclusion does not.

**A1095.** Converse: 'If a triangle is isosceles, then it is equilateral', which is false (e.g. sides 5, 5, 8). Contrapositive: 'If a triangle is not isosceles, then it is not equilateral', which is true.
<!-- id: specialist-1-1-4 -->

Explanation: The contrapositive always has the same truth value as the original statement, which is true. The converse needs its own check.

**A1096.** D. ∃x ∈ R such that x² < 0
<!-- id: specialist-1-1-5 -->

Explanation: Negating swaps ∀ for ∃ and negates the predicate; the negation of x² ≥ 0 is x² < 0.

**A1097.** A. ∀n ∈ N, n² ≠ 2n
<!-- id: specialist-1-1-6 -->

Explanation: The negation of 'there exists n with property P' is 'for every n, P fails'.

**A1098.** B. p = 2
<!-- id: specialist-1-1-7 -->

Explanation: 2 is prime and even. 9 and 1 are not prime, and 3 is an odd prime, so it agrees with the claim.

**A1099.** Take a = 3, b = 4: √(9 + 16) = 5, but a + b = 7, and 5 ≠ 7.
<!-- id: specialist-1-1-8 -->

Explanation: Any pair with a and b both non-zero works. Show both sides with numbers to earn the mark.

**A1100.** C. n = 40
<!-- id: specialist-1-1-9 -->

Explanation: At n = 40 the expression is 1600 + 40 + 41 = 1681 = 41², which is composite. n = 1, 10 and 20 give the primes 43, 151 and 461.

**A1101.** D. ∀x ∈ R ∃y ∈ R such that y > x
<!-- id: specialist-1-1-10 -->

Explanation: For any x, choose y = x + 1. The second option would need a largest real number, x = 0.5 gives 0.25 < 0.5, and no real number squares to −1.

**A1102.** A. True
<!-- id: specialist-1-1-11 -->

Explanation: An implication is false only when P is true and Q is false. In every other case, including a false hypothesis, it is true.

**A1103.** Take n = 3: 2³ = 8 and 3² = 9, and 8 < 9, so the statement is false. (n = 2 or n = 4 also work, since equality holds there.)
<!-- id: specialist-1-1-12 -->

Explanation: One explicit counterexample with both sides evaluated is enough to disprove a universal statement.

**A1104.** B. P ⇒ Q and ¬Q ⇒ ¬P
<!-- id: specialist-1-1-13 -->

Explanation: A statement and its contrapositive always have the same truth value. The converse and the inverse are not equivalent to it, and P ∧ ¬Q is its negation.

**A1105.** C. It is false; x = −3 is a counterexample.
<!-- id: specialist-1-1-14 -->

Explanation: A counterexample must make the hypothesis true and the conclusion false. x = −3 gives x² = 9 but x ≠ 3, while x = 0 and x = 9 do not satisfy x² = 9.

**A1106.** D. The statement and its contrapositive are true; the converse is false.
<!-- id: specialist-1-1-15 -->

Explanation: Every square is a rectangle, so the statement and its contrapositive hold. A 2 × 5 rectangle is not a square, so the converse fails.

**A1107.** Negation: '∀x ∈ R, x² + 1 ≠ 0'. The negation is true, because x² ≥ 0 gives x² + 1 ≥ 1 > 0 for every real x.
<!-- id: specialist-1-1-16 -->

Explanation: Swap ∃ for ∀ and negate the equation. Justify why no real solution exists.

**A1108.** A. If n is divisible by 6, then n is even.
<!-- id: specialist-1-1-17 -->

Explanation: 'Q is necessary for P' means P ⇒ Q: whenever n is divisible by 6, n must be even.

**A1109.** B. n is odd ⇔ n² is odd
<!-- id: specialist-1-1-18 -->

Explanation: An odd n gives an odd n², and an even n gives an even n². The others fail at n = −3, n = 2 and n = 2 respectively.

**A1110.** C. At least one student in the class did not pass the SAC.
<!-- id: specialist-1-1-19 -->

Explanation: The negation of 'for all, P' is 'there exists one for which P fails', which is at least one student not passing.

**A1111.** False. Counterexample: a = −3, b = 1. Here a < b, but a² = 9 > 1 = b².
<!-- id: specialist-1-1-20 -->

Explanation: The claim holds only for non-negative a and b. A negative a with a large magnitude breaks it.

**A1112.** D. ∃x ∈ Z such that ∀y ∈ Z, x + y ≠ 0
<!-- id: specialist-1-1-21 -->

Explanation: Each quantifier flips (∀ becomes ∃ and ∃ becomes ∀) while the order stays the same, and the predicate is negated.

**A1113.** A. x = 0.5
<!-- id: specialist-1-1-22 -->

Explanation: x = 0.5 > 0 but x³ = 0.125 < 0.5. x = −0.5 does not satisfy the hypothesis, and x = 2 and x = 3 satisfy the claim.

**A1114.** B. If n is not a multiple of 4, then n is not a multiple of 2.
<!-- id: specialist-1-1-23 -->

Explanation: The inverse fails for n = 2, which is not a multiple of 4 but is a multiple of 2. The other three statements are always true.

**A1115.** The first is true: for any x, take y = x + 1. The second is false: it says some y is greater than every real number, but taking x = y gives x < y false.
<!-- id: specialist-1-1-24 -->

Explanation: The order of quantifiers matters. In the first, y may depend on x; in the second, one y must work for all x.

**A1116.** √2 and −√2 are both irrational, but √2 + (−√2) = 0, which is rational.
<!-- id: specialist-1-1-25 -->

Explanation: A single counterexample disproves the claim. Other valid pairs include (1 + √2) and (1 − √2), which sum to 2.

**A1117.** D. There exists an integer n such that, for every integer m, m ≤ n
<!-- id: specialist-1-1-c1 -->

Explanation: Negating swaps the quantifiers (\(\forall \leftrightarrow \exists\)) and negates the statement inside: \(\neg(m > n)\) is \(m \le n\).

#### Direct proof and divisibility

**A1118.** B. n² = 2(2k² + 2k) + 1
<!-- id: specialist-1-2-1 -->

Explanation: (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which has the form 2m + 1 with m an integer.

**A1119.** C. 2
<!-- id: specialist-1-2-2 -->

Explanation: One of two consecutive integers is even, so the product is even. n = 1 gives 2, which is not divisible by 3, 4 or 5.

**A1120.** D. 6
<!-- id: specialist-1-2-3 -->

Explanation: Three consecutive integers include a multiple of 2 and a multiple of 3, so 6 divides the product. n = 1 gives 6, which rules out 4, 9 and 12.

**A1121.** Let the integers be 2a and 2b, where a, b ∈ Z. Then 2a + 2b = 2(a + b), and a + b is an integer, so the sum is even.
<!-- id: specialist-1-2-4 -->

Explanation: Define the even integers with separate variables, and finish by writing the sum as 2 × (an integer).

**A1122.** A. a | c
<!-- id: specialist-1-2-5 -->

Explanation: If b = am and c = bn, then c = a(mn), so a divides c. Divisibility is transitive.

**A1123.** B. 3
<!-- id: specialist-1-2-6 -->

Explanation: (n − 1) + n + (n + 1) = 3n. 1 + 2 + 3 = 6 is not divisible by 9, and 2 + 3 + 4 = 9 is not divisible by 2 or 6.

**A1124.** C. 2(m + n + 1)
<!-- id: specialist-1-2-7 -->

Explanation: (2m + 1) + (2n + 1) = 2m + 2n + 2 = 2(m + n + 1), which is 2 times an integer.

**A1125.** n² + n = n(n + 1). Of the consecutive integers n and n + 1, one is even, so the product is even. (Or by cases: if n = 2k then n² + n = 2(2k² + k); if n = 2k + 1 then n² + n = 2(2k² + 3k + 1).)
<!-- id: specialist-1-2-8 -->

Explanation: Either the consecutive-integer argument or a full case analysis earns the marks. Both cases must be shown.

**A1126.** D. (n − 1)n(n + 1)
<!-- id: specialist-1-2-9 -->

Explanation: n³ − n = n(n² − 1) = (n − 1)n(n + 1), which is a product of three consecutive integers and so is divisible by 6.

**A1127.** A. n² − n is even.
<!-- id: specialist-1-2-10 -->

Explanation: n² − n = n(n − 1) is a product of consecutive integers, so it is even. The others fail at n = 1, n = 2 and n = 2 respectively.

**A1128.** B. 1
<!-- id: specialist-1-2-11 -->

Explanation: n² = 9k² + 12k + 4 = 3(3k² + 4k + 1) + 1, so the remainder is 1 for every k.

**A1129.** Since a | b and a | c, b = ak and c = am for some integers k, m. Then b + c = a(k + m), and k + m is an integer, so a | (b + c).
<!-- id: specialist-1-2-12 -->

Explanation: Use the definition of divisibility and different letters for the two multipliers.

**A1130.** C. 0 or 1 only
<!-- id: specialist-1-2-13 -->

Explanation: (2k)² = 4k² leaves remainder 0, and (2k + 1)² = 4(k² + k) + 1 leaves remainder 1.

**A1131.** D. 4
<!-- id: specialist-1-2-14 -->

Explanation: 5 ≡ 1 (mod 4), so 5ⁿ ≡ 1 and 5ⁿ − 1 ≡ 0 (mod 4). n = 1 gives 4, which is not divisible by 3, 6 or 8.

**A1132.** A. 8
<!-- id: specialist-1-2-15 -->

Explanation: 2k(2k + 2) = 4k(k + 1), and k(k + 1) is even, so the product is a multiple of 8. 2 × 4 = 8 rules out 16, 6 and 12.

**A1133.** Let n = 2k + 1. Then n² − 1 = 4k² + 4k = 4k(k + 1). k(k + 1) is a product of consecutive integers, so it is even: k(k + 1) = 2m. Hence n² − 1 = 8m.
<!-- id: specialist-1-2-16 -->

Explanation: The key step is that k(k + 1) is even, which supplies the extra factor of 2.

**A1134.** B. 2a − 5b
<!-- id: specialist-1-2-17 -->

Explanation: With a = 3m and b = 3n, 2a − 5b = 3(2m − 5n). With a = b = 0, the other options give 1, 2 and 1, which are not multiples of 3.

**A1135.** C. b ≠ 0 and d ≠ 0, so that bd ≠ 0
<!-- id: specialist-1-2-18 -->

Explanation: xy = ac/(bd), which is a ratio of integers. It is a valid rational number only if the denominator bd is non-zero.

**A1136.** D. 10ᵏ − 1 is divisible by 9 for every integer k ≥ 0
<!-- id: specialist-1-2-19 -->

Explanation: Each digit dₖ contributes dₖ·10ᵏ = dₖ(10ᵏ − 1) + dₖ, so the number equals a multiple of 9 plus the digit sum.

**A1137.** Let the integers be 2a + 1 and 2b + 1. Their product is 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1, which has the form 2m + 1 with m an integer, so it is odd.
<!-- id: specialist-1-2-20 -->

Explanation: Expand fully and write the result in the form 2m + 1.

**A1138.** A. Let n = 4k for some integer k.
<!-- id: specialist-1-2-21 -->

Explanation: A direct proof starts from the hypothesis. Then n² = 16k², a multiple of 16.

**A1139.** B. (√a − √b)² ≥ 0
<!-- id: specialist-1-2-22 -->

Explanation: (√a − √b)² = a − 2√(ab) + b ≥ 0 rearranges to a + b ≥ 2√(ab).

**A1140.** C. odd
<!-- id: specialist-1-2-23 -->

Explanation: n² + n = n(n + 1) is even, so adding 1 gives an odd number. n = 4 gives 21, which is not prime, and n = 2 gives 7, which is not divisible by 3.

**A1141.** Complete the square: x² − 6x + 10 = (x − 3)² + 1. Since (x − 3)² ≥ 0, the expression is at least 1, so it is greater than 0 for all real x.
<!-- id: specialist-1-2-24 -->

Explanation: Completing the square is the cleanest direct proof. A discriminant argument (Δ = 36 − 40 < 0 with a positive leading coefficient) is also accepted.

**A1142.** n³ − n = (n − 1)n(n + 1), a product of three consecutive integers. One of them is a multiple of 2 and one is a multiple of 3. Since 2 and 3 are coprime, 6 divides the product.
<!-- id: specialist-1-2-25 -->

Explanation: State clearly why both 2 and 3 divide the product and why that gives divisibility by 6.

**A1143.** \(n^3 - n = (n - 1)n(n + 1)\), a product of three consecutive integers, so it contains a multiple of 2 and a multiple of 3, and is therefore divisible by 6.
<!-- id: specialist-1-2-c1 -->

Explanation: Factorise first. Among any three consecutive integers at least one is even and exactly one is a multiple of 3; since 2 and 3 are coprime, the product is divisible by 6.

#### Contradiction and contrapositive proofs

**A1144.** C. √2 = p/q, where p and q are integers with q ≠ 0 and no common factors
<!-- id: specialist-1-3-1 -->

Explanation: A proof by contradiction assumes the negation of the claim, that √2 is rational, written in lowest terms.

**A1145.** D. p² is even, so p is even.
<!-- id: specialist-1-3-2 -->

Explanation: p² = 2q² is a multiple of 2, and an odd number has an odd square, so p must be even. That q is even only follows after substituting p = 2k.

**A1146.** A. Both p and q turn out to be even, which contradicts p/q being in lowest terms.
<!-- id: specialist-1-3-3 -->

Explanation: After showing p = 2k, we get q² = 2k², so q is also even. Then 2 is a common factor, which contradicts the assumption.

**A1147.** Assume √3 = p/q with p, q integers, q ≠ 0, in lowest terms. Then p² = 3q², so 3 | p² and, since 3 is prime, 3 | p. Write p = 3k: 9k² = 3q² gives q² = 3k², so 3 | q. Then 3 divides both p and q, which contradicts lowest terms. Hence √3 is irrational.
<!-- id: specialist-1-3-4 -->

Explanation: Marks for the lowest-terms assumption, the deduction that 3 | p, the deduction that 3 | q, and a clearly stated contradiction.

**A1148.** B. If n is odd, then n² is odd.
<!-- id: specialist-1-3-5 -->

Explanation: The contrapositive of P ⇒ Q is ¬Q ⇒ ¬P. Here ¬Q is 'n is odd' and ¬P is 'n² is odd'.

**A1149.** C. N = p₁p₂…pₖ + 1
<!-- id: specialist-1-3-6 -->

Explanation: N leaves remainder 1 when divided by each pᵢ, so no listed prime divides it.

**A1150.** D. None of p₁, …, pₖ divides N, so N has a prime factor not in the list.
<!-- id: specialist-1-3-7 -->

Explanation: N > 1 has some prime factor, and that factor cannot be one of the pᵢ. N itself need not be prime.

**A1151.** Contrapositive: if n is even, then n² is even. Let n = 2k. Then n² = 4k² = 2(2k²), which is even. Since the contrapositive is true, the original statement is true.
<!-- id: specialist-1-3-8 -->

Explanation: State the contrapositive explicitly before proving it.

**A1152.** A. 2 × 3 × 5 × 7 × 11 × 13 + 1
<!-- id: specialist-1-3-9 -->

Explanation: 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30031 = 59 × 509, which is composite. The others give the primes 7, 31 and 211.

**A1153.** B. If n is even, then 3n + 2 is even.
<!-- id: specialist-1-3-10 -->

Explanation: Negate and swap: ¬(n odd) ⇒ ¬(3n + 2 odd). With n = 2k, 3n + 2 = 2(3k + 1), which is even.

**A1154.** C. 2ᵖ is even but 3^q is odd.
<!-- id: specialist-1-3-11 -->

Explanation: For p ≥ 1, 2ᵖ is even, while every power of 3 is odd, so the two cannot be equal.

**A1155.** Assume r is the smallest positive rational. Then r/2 is rational (a ratio of integers), positive, and r/2 < r. This contradicts r being the smallest, so no smallest positive rational exists.
<!-- id: specialist-1-3-12 -->

Explanation: Show that r/2 is rational, positive and smaller than r.

**A1156.** D. N + 2 is even and greater than N, a contradiction.
<!-- id: specialist-1-3-13 -->

Explanation: N + 2 = 2(k + 1) is even and larger than N, which contradicts N being the largest.

**A1157.** A. If x and y are both rational, then xy is rational.
<!-- id: specialist-1-3-14 -->

Explanation: This is the contrapositive. The negation of 'x or y irrational' is 'x and y both rational', and that case is easy to prove directly.

**A1158.** B. n = 3k + 1 and n = 3k + 2
<!-- id: specialist-1-3-15 -->

Explanation: The contrapositive assumes n is not divisible by 3, which leaves remainders 1 and 2. Both cases give n² ≡ 1 (mod 3).

**A1159.** Suppose 1/x is rational: 1/x = p/q with p, q integers and q ≠ 0. Since 1/x ≠ 0, p ≠ 0. Then x = q/p is rational, which contradicts x being irrational. So 1/x is irrational.
<!-- id: specialist-1-3-16 -->

Explanation: Note that p ≠ 0, so that dividing by p is valid.

**A1160.** C. The left side equals 2(2a + 3b), which is even, but 1 is odd.
<!-- id: specialist-1-3-17 -->

Explanation: Assuming integer solutions exist leads to even = odd, which is impossible.

**A1161.** D. 3 is prime and 3 | p², so 3 | p.
<!-- id: specialist-1-3-18 -->

Explanation: If a prime divides a product (here p × p), it divides one of the factors. That q is divisible by 3 is only shown afterwards.

**A1162.** A. a + b ≥ 20, a < 10 and b < 10
<!-- id: specialist-1-3-19 -->

Explanation: Assume the hypothesis holds and the conclusion fails. The negation of 'a ≥ 10 or b ≥ 10' is 'a < 10 and b < 10'. This then gives a + b < 20, a contradiction.

**A1163.** Since log₂(5) > 0, assume log₂(5) = p/q with p, q positive integers. Then 2^(p/q) = 5, so 2ᵖ = 5^q. The left side is even (p ≥ 1) and the right side is odd, a contradiction. Hence log₂(5) is irrational.
<!-- id: specialist-1-3-20 -->

Explanation: Justify that p and q can be taken as positive, and state the parity contradiction.

**A1164.** B. √3 = r − 2 would be rational, which contradicts that √3 is irrational (rationals are closed under subtraction).
<!-- id: specialist-1-3-21 -->

Explanation: Rearranging gives √3 = r − 2. A difference of rationals is rational, so this contradicts the known irrationality of √3.

**A1165.** C. Prove Q ⇒ P.
<!-- id: specialist-1-3-22 -->

Explanation: Q ⇒ P is the converse, which is not logically equivalent to P ⇒ Q. The other three are direct proof, contrapositive and contradiction.

**A1166.** D. Assume no two share a birth month; then there are at most 12 students, a contradiction.
<!-- id: specialist-1-3-23 -->

Explanation: With 12 months and distinct months for everyone, there can be at most 12 students. This is the pigeonhole principle.

**A1167.** Contrapositive: if a and b are both odd, then ab is odd. Let a = 2m + 1 and b = 2n + 1. Then ab = 4mn + 2m + 2n + 1 = 2(2mn + m + n) + 1, which is odd. Hence the original statement holds.
<!-- id: specialist-1-3-24 -->

Explanation: The negation of 'a even or b even' is 'a odd and b odd'. Check that this negation is correct.

**A1168.** Assume such x and y exist. Then (x − y)(x + y) = 1. Since x + y ≥ 2 is a positive integer, the product of the integers x − y and x + y cannot be 1 (it would need x + y = 1). This is a contradiction.
<!-- id: specialist-1-3-25 -->

Explanation: Alternatively, both factors must equal 1, which gives y = 0, not positive. Either line of reasoning is accepted.

**A1169.** Suppose \(\log_2 3 = \frac{p}{q}\) with \(p, q\) positive integers. Then \(2^{p/q} = 3\), so \(2^p = 3^q\). The left side is even and the right side is odd, a contradiction, so \(\log_2 3\) is irrational.
<!-- id: specialist-1-3-c1 -->

Explanation: State the assumption clearly, derive an impossibility (an even number equal to an odd number), and conclude. \(p, q > 0\) because \(\log_2 3 > 0\).

#### Mathematical induction

**A1170.** D. Check n = 1: 2¹ = 2 and 1 + 1 = 2, so 2 ≥ 2 holds.
<!-- id: specialist-1-4-1 -->

Explanation: The base case is the smallest value in the domain, n = 1, and the inequality holds there with equality.

**A1171.** A. P(k) ⇒ P(k + 1) for every k in the domain
<!-- id: specialist-1-4-2 -->

Explanation: Assuming the statement for n = k (the inductive hypothesis), we must deduce it for n = k + 1.

**A1172.** B. k(k + 1)(2k + 1)/6 + (k + 1)²
<!-- id: specialist-1-4-3 -->

Explanation: The sum to k + 1 equals the sum to k plus the next term (k + 1)². Factoring out (k + 1)/6 leaves 2k² + 7k + 6 = (k + 2)(2k + 3).

**A1173.** Base: n = 1, LHS = 1 = 1(2)/2. Assume 1 + … + k = k(k + 1)/2. Then 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2, which is the formula for n = k + 1. By induction, the result holds for all n ∈ N.
<!-- id: specialist-1-4-4 -->

Explanation: Marks for the base case, a clearly stated inductive hypothesis, the algebra to reach the n = k + 1 form, and a conclusion.

**A1174.** C. 2k + 1
<!-- id: specialist-1-4-5 -->

Explanation: The (k + 1)th odd number is 2(k + 1) − 1 = 2k + 1, and k² + 2k + 1 = (k + 1)².

**A1175.** D. 3(3ᵏ − 1) + 2
<!-- id: specialist-1-4-6 -->

Explanation: 3(3ᵏ − 1) + 2 = 3^(k+1) − 1. Both terms are even when 3ᵏ − 1 is even.

**A1176.** A. 6(7m + 1)
<!-- id: specialist-1-4-7 -->

Explanation: 7^(k+1) − 1 = 7·7ᵏ − 1 = 7(6m + 1) − 1 = 42m + 6 = 6(7m + 1).

**A1177.** Base: 5¹ − 1 = 4. Assume 5ᵏ − 1 = 4m. Then 5^(k+1) − 1 = 5·5ᵏ − 1 = 5(4m + 1) − 1 = 20m + 4 = 4(5m + 1), which is divisible by 4. Hence true for all n ∈ N.
<!-- id: specialist-1-4-8 -->

Explanation: Substitute 5ᵏ = 4m + 1 from the hypothesis and finish with 4 × (an integer).

**A1178.** B. 5
<!-- id: specialist-1-4-9 -->

Explanation: 2⁴ = 16 = 4², so n = 4 fails the strict inequality, while 2⁵ = 32 > 25 and the inequality holds from then on. n = 1 works, but n = 2, 3 and 4 fail.

**A1179.** C. 4
<!-- id: specialist-1-4-10 -->

Explanation: 3! = 6 < 8, but 4! = 24 > 16. The inequality then holds for all n ≥ 4 by induction.

**A1180.** D. 17
<!-- id: specialist-1-4-11 -->

Explanation: a₂ = 3, a₃ = 5, a₄ = 9, a₅ = 17, which matches 2⁴ + 1 = 17.

**A1181.** Base: n = 1 gives 1 = 1. Assume the sum to k is k²(k + 1)²/4. Then adding (k + 1)³ gives (k + 1)²[k² + 4(k + 1)]/4 = (k + 1)²(k + 2)²/4 = ((k + 1)(k + 2)/2)². Hence true for all n.
<!-- id: specialist-1-4-12 -->

Explanation: Factor out (k + 1)²/4 early, and recognise k² + 4k + 4 = (k + 2)².

**A1182.** A. n(n + 1)(n + 2)/3
<!-- id: specialist-1-4-13 -->

Explanation: n = 1 gives 2 and n = 2 gives 8, which match. The other formulas fail at n = 1 or n = 2 (e.g. 2·3·5/3 = 10 ≠ 8).

**A1183.** B. n/(n + 1)
<!-- id: specialist-1-4-14 -->

Explanation: n = 1 gives 1/2, and k/(k + 1) + 1/((k + 1)(k + 2)) = (k² + 2k + 1)/((k + 1)(k + 2)) = (k + 1)/(k + 2).

**A1184.** C. Going from n = 1 to n = 2, because the two overlapping groups of k horses have no horse in common
<!-- id: specialist-1-4-15 -->

Explanation: The argument relies on overlapping groups sharing a horse. When k = 1, the groups {h₁} and {h₂} do not overlap, so P(1) ⇒ P(2) fails.

**A1185.** Base: n = 2 gives 9 > 5. Assume 3ᵏ > 2k + 1 for some k ≥ 2. Then 3^(k+1) = 3·3ᵏ > 3(2k + 1) = 6k + 3 = (2k + 3) + 4k > 2k + 3 = 2(k + 1) + 1, since 4k > 0. Hence true for all n ≥ 2.
<!-- id: specialist-1-4-16 -->

Explanation: The step must reach 2(k + 1) + 1 and justify the final inequality (4k > 0).

**A1186.** D. All integers n ≥ 3
<!-- id: specialist-1-4-17 -->

Explanation: The induction starts at the base case n = 3 and moves upward. Nothing is established for n = 1 or n = 2.

**A1187.** A. 4(4ᵏ + 5) − 15
<!-- id: specialist-1-4-18 -->

Explanation: 4(4ᵏ + 5) − 15 = 4^(k+1) + 20 − 15 = 4^(k+1) + 5. Both terms are divisible by 3.

**A1188.** B. 1023
<!-- id: specialist-1-4-19 -->

Explanation: The sum 1 + 2 + … + 2⁹ has 10 terms, so n = 10 and the total is 2¹⁰ − 1 = 1023.

**A1189.** Base: 6 + 4 = 10 = 5 × 2. Assume 6ᵏ + 4 = 5m. Then 6^(k+1) + 4 = 6(6ᵏ + 4) − 20 = 30m − 20 = 5(6m − 4), which is divisible by 5. Hence true for all n ∈ N.
<!-- id: specialist-1-4-20 -->

Explanation: Writing 6^(k+1) + 4 in terms of 6ᵏ + 4 shows the inductive hypothesis being used.

**A1190.** C. 5
<!-- id: specialist-1-4-21 -->

Explanation: 11 ≡ 1 (mod 5), so 11ⁿ − 6 ≡ 1 − 6 = −5 ≡ 0 (mod 5). n = 1 gives 5, which rules out 3, 7 and 10.

**A1191.** D. cos A cos B − sin A sin B = cos(A + B) and sin A cos B + cos A sin B = sin(A + B)
<!-- id: specialist-1-4-22 -->

Explanation: Multiplying cos(kθ) + i sin(kθ) by cos θ + i sin θ gives real and imaginary parts that are the compound-angle expansions for (k + 1)θ.

**A1192.** A. 1 + x > 0
<!-- id: specialist-1-4-23 -->

Explanation: Multiplying an inequality by a positive quantity keeps its direction, so x > −1 is needed. Then (1 + kx)(1 + x) = 1 + (k + 1)x + kx² ≥ 1 + (k + 1)x.

**A1193.** Base: 2·3⁰ − 1 = 1 = a₁. Assume a_{k} = 2·3^(k−1) − 1. Then a_{k+1} = 3(2·3^(k−1) − 1) + 2 = 2·3ᵏ − 3 + 2 = 2·3ᵏ − 1, which is the formula for n = k + 1. Hence true for all n ∈ N.
<!-- id: specialist-1-4-24 -->

Explanation: Substitute the hypothesis into the recurrence and simplify to the target form.

**A1194.** Base: 1 + 2 = 3. Assume k³ + 2k = 3m. Then (k + 1)³ + 2(k + 1) = k³ + 3k² + 3k + 1 + 2k + 2 = (k³ + 2k) + 3(k² + k + 1) = 3(m + k² + k + 1), which is divisible by 3. Hence true for all n ∈ N.
<!-- id: specialist-1-4-25 -->

Explanation: Group the expansion into (k³ + 2k) plus a multiple of 3.

**A1195.** Base: \(5^1 - 1 = 4\). Step: if \(5^k - 1 = 4m\), then \(5^{k+1} - 1 = 5 \cdot 5^k - 1 = 5(4m + 1) - 1 = 20m + 4 = 4(5m + 1)\). So the statement holds for all \(n \in \mathbb{N}\).
<!-- id: specialist-1-4-c1 -->

Explanation: Rewrite \(5^{k+1}\) using the assumption, then factor out 4. Finish with a conclusion sentence.

### Complex numbers

#### Cartesian and polar forms

**A1196.** A. 5
<!-- id: specialist-2-1-1 -->

Explanation: |z| = √(3² + (−4)²) = √25 = 5.

**A1197.** B. 3π/4
<!-- id: specialist-2-1-2 -->

Explanation: The point (−1, 1) lies in the second quadrant at angle π − π/4 = 3π/4 from the positive real axis.

**A1198.** C. −5π/6
<!-- id: specialist-2-1-3 -->

Explanation: The point (−√3, −1) is in the third quadrant; the principal argument is −(π − π/6) = −5π/6.

**A1199.** z = 3√2 cis(3π/4)
<!-- id: specialist-2-1-4 -->

Explanation: |z| = √(9 + 9) = 3√2; the point (−3, 3) is in the second quadrant so Arg(z) = 3π/4.

**A1200.** D. 1 + √3 i
<!-- id: specialist-2-1-5 -->

Explanation: 2cis(π/3) = 2cos(π/3) + 2i sin(π/3) = 1 + √3 i.

**A1201.** A. 5 + i
<!-- id: specialist-2-1-6 -->

Explanation: Expanding: 2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i.

**A1202.** B. 2 − i
<!-- id: specialist-2-1-7 -->

Explanation: Multiply by the conjugate: (3 + i)(1 − i)/2 = (4 − 2i)/2 = 2 − i.

**A1203.** a = 1, b = 3
<!-- id: specialist-2-1-8 -->

Explanation: a + bi = (5 + 5i)/(2 − i) = (5 + 5i)(2 + i)/5 = (5 + 15i)/5 = 1 + 3i. Check: (1 + 3i)(2 − i) = 5 + 5i.

**A1204.** C. 4cis(π/5)
<!-- id: specialist-2-1-9 -->

Explanation: Conjugation keeps the modulus and negates the argument.

**A1205.** D. 6cis(5π/12)
<!-- id: specialist-2-1-10 -->

Explanation: Multiply moduli (2 × 3 = 6) and add arguments (π/4 + π/6 = 5π/12).

**A1206.** A. 3cis(−5π/6)
<!-- id: specialist-2-1-11 -->

Explanation: Divide moduli to get 3; subtract arguments: 2π/3 + π/2 = 7π/6, which is −5π/6 as a principal argument.

**A1207.** z/z̄ = −3/5 + (4/5)i
<!-- id: specialist-2-1-12 -->

Explanation: (1 + 2i)/(1 − 2i) = (1 + 2i)²/5 = (−3 + 4i)/5. Note |z/z̄| = 1 as expected.

**A1208.** B. (1/2)cis(−π/3)
<!-- id: specialist-2-1-13 -->

Explanation: 1/z has modulus 1/|z| and argument −Arg(z).

**A1209.** C. −i
<!-- id: specialist-2-1-14 -->

Explanation: 2027 = 4 × 506 + 3, so i²⁰²⁷ = i³ = −i.

**A1210.** D. a² + b²
<!-- id: specialist-2-1-15 -->

Explanation: (a + bi)(a − bi) = a² − b²i² = a² + b² = |z|².

**A1211.** ±(3 − 2i)
<!-- id: specialist-2-1-16 -->

Explanation: Let (a + bi)² = 5 − 12i, so a² − b² = 5 and 2ab = −12; a = 3, b = −2 works (and its negative).

**A1212.** A. 2Re(z)
<!-- id: specialist-2-1-17 -->

Explanation: The imaginary parts cancel: (x + yi) + (x − yi) = 2x.

**A1213.** B. 2 + i
<!-- id: specialist-2-1-18 -->

Explanation: With z = x + yi: 3x − yi = 6 − i, so x = 2 and y = 1.

**A1214.** C. 2cis(−π/2)
<!-- id: specialist-2-1-19 -->

Explanation: −2i lies on the negative imaginary axis, 2 units from the origin, so the principal argument is −π/2.

**A1215.** −2√3 − 2i
<!-- id: specialist-2-1-20 -->

Explanation: 4cos(−5π/6) = −2√3 and 4sin(−5π/6) = −2.

**A1216.** D. 1/2
<!-- id: specialist-2-1-21 -->

Explanation: 1/(1 + i) = (1 − i)/2, so the real part is 1/2.

**A1217.** A. −2π/3
<!-- id: specialist-2-1-22 -->

Explanation: −z is a rotation of z by π; π/3 + π = 4π/3, which as a principal argument is −2π/3.

**A1218.** B. 2√2
<!-- id: specialist-2-1-23 -->

Explanation: |z₁z₂| = |z₁||z₂| = √2 × 2 = 2√2.

**A1219.** z²w = 4cis(7π/12)
<!-- id: specialist-2-1-24 -->

Explanation: z² = 4cis(π/3); multiplying by w adds π/4 to the argument: π/3 + π/4 = 7π/12.

**A1220.** z = −2i
<!-- id: specialist-2-1-25 -->

Explanation: (1 + i)⁴ = (2i)² = −4 and (1 − i)² = −2i, so z = −4/(−2i) = 2/i = −2i.

**A1221.** A. \(-\dfrac{5\pi}{12}\)
<!-- id: specialist-2-1-c1 -->

Explanation: \(\text{Arg}(1 - i) - \text{Arg}(\sqrt{3} + i) = -\frac{\pi}{4} - \frac{\pi}{6} = -\frac{5\pi}{12}\), which lies in \((-\pi, \pi]\).

#### De Moivre's theorem and roots

**A1222.** C. 16
<!-- id: specialist-2-2-1 -->

Explanation: 1 + i = √2 cis(π/4), so (1 + i)⁸ = (√2)⁸ cis(2π) = 16.

**A1223.** D. −64
<!-- id: specialist-2-2-2 -->

Explanation: √3 + i = 2cis(π/6), so the power is 2⁶ cis(π) = −64.

**A1224.** A. 1/2 + (√3/2)i
<!-- id: specialist-2-2-3 -->

Explanation: (cis(π/12))⁴ = cis(π/3) = 1/2 + (√3/2)i.

**A1225.** z = −2, 1 + √3 i, 1 − √3 i
<!-- id: specialist-2-2-4 -->

Explanation: −8 = 8cis(π), so z = 2cis(π/3 + 2kπ/3): 2cis(π/3), 2cis(π), 2cis(−π/3).

**A1226.** B. 4
<!-- id: specialist-2-2-5 -->

Explanation: Arg((1 + i)ⁿ) = nπ/4, which must be a multiple of π, so the smallest n is 4.

**A1227.** C. 3
<!-- id: specialist-2-2-6 -->

Explanation: Arg = nπ/6 must equal π/2 + kπ; n = 3 gives π/2.

**A1228.** D. 5
<!-- id: specialist-2-2-7 -->

Explanation: A non-zero complex number has exactly n distinct nth roots.

**A1229.** z = √3 − i, 1 + √3 i, −√3 + i, −1 − √3 i
<!-- id: specialist-2-2-8 -->

Explanation: −8 − 8√3 i = 16cis(−2π/3), so z = 2cis(−π/6 + kπ/2) for k = 0, 1, 2, 3.

**A1230.** A. −2i
<!-- id: specialist-2-2-9 -->

Explanation: (−2i)³ = −8i³ = 8i. The cube roots are 2cis(π/6), 2cis(5π/6) and 2cis(−π/2) = −2i.

**A1231.** B. 0
<!-- id: specialist-2-2-10 -->

Explanation: The roots are the solutions of zⁿ − 1 = 0, whose zⁿ⁻¹ coefficient is 0, so their sum is 0 (they are symmetric about the origin).

**A1232.** C. π/4
<!-- id: specialist-2-2-11 -->

Explanation: The 8 roots are equally spaced around a circle, so they are 2π/8 = π/4 apart.

**A1233.** −512 + 512√3 i
<!-- id: specialist-2-2-12 -->

Explanation: 1 − √3 i = 2cis(−π/3), so the power is 1024cis(−10π/3) = 1024cis(2π/3) = 1024(−1/2 + (√3/2)i).

**A1234.** D. √2 + √2 i
<!-- id: specialist-2-2-13 -->

Explanation: √2 + √2 i = 2cis(π/4) and (2cis(π/4))⁴ = 16cis(π) = −16.

**A1235.** A. 2cos(nθ)
<!-- id: specialist-2-2-14 -->

Explanation: zⁿ = cis(nθ) and z⁻ⁿ = cis(−nθ); the sine terms cancel, leaving 2cos(nθ).

**A1236.** B. 4cos³θ − 3cos θ
<!-- id: specialist-2-2-15 -->

Explanation: The real part of (cos θ + i sin θ)³ is cos³θ − 3cos θ sin²θ = 4cos³θ − 3cos θ.

**A1237.** cos(4θ) = 8cos⁴θ − 8cos²θ + 1
<!-- id: specialist-2-2-16 -->

Explanation: Re(cos θ + i sin θ)⁴ = cos⁴θ − 6cos²θ sin²θ + sin⁴θ; substitute sin²θ = 1 − cos²θ and simplify.

**A1238.** C. 16i
<!-- id: specialist-2-2-17 -->

Explanation: (2cis(π/8))⁴ = 16cis(π/2) = 16i.

**A1239.** D. −1/4
<!-- id: specialist-2-2-18 -->

Explanation: (1 − i)² = −2i, so (1 − i)⁴ = −4 and z⁻⁴ = −1/4.

**A1240.** A. 8
<!-- id: specialist-2-2-19 -->

Explanation: −1 + √3 i = 2cis(2π/3), so the cube is 8cis(2π) = 8.

**A1241.** z = 1 + √3 i or z = −1 − √3 i
<!-- id: specialist-2-2-20 -->

Explanation: −2 + 2√3 i = 4cis(2π/3), so z = 2cis(π/3) or 2cis(−2π/3).

**A1242.** B. 3 + 3i
<!-- id: specialist-2-2-21 -->

Explanation: The solutions are ±3 and ±3i; |3 + 3i| = 3√2 ≠ 3, so it cannot be a root.

**A1243.** C. 0
<!-- id: specialist-2-2-22 -->

Explanation: ω³ − 1 = (ω − 1)(ω² + ω + 1) = 0 and ω ≠ 1, so ω² + ω + 1 = 0.

**A1244.** D. −π/10
<!-- id: specialist-2-2-23 -->

Explanation: The arguments are (π/2 + 2kπ)/5: π/10, π/2, 9π/10, −7π/10, −3π/10. Five times −π/10 gives −π/2, not π/2.

**A1245.** −2
<!-- id: specialist-2-2-24 -->

Explanation: z⁵ + z⁻⁵ = 2cos(5 × π/5) = 2cos π = −2.

**A1246.** n = 8, giving (1 − i)⁸ = 16
<!-- id: specialist-2-2-25 -->

Explanation: 1 − i = √2 cis(−π/4); −nπ/4 must be a multiple of 2π, so n = 8 and (√2)⁸ = 16.

**A1247.** \(z = \pm\sqrt{2} \pm \sqrt{2}\,i\) (all four sign combinations)
<!-- id: specialist-2-2-c1 -->

Explanation: \(-16 = 16\,\text{cis}(\pi)\), so \(z = 2\,\text{cis}\left(\frac{\pi}{4} + \frac{k\pi}{2}\right)\), \(k = 0, 1, 2, 3\): \(\sqrt{2} + \sqrt{2}i\), \(-\sqrt{2} + \sqrt{2}i\), \(-\sqrt{2} - \sqrt{2}i\), \(\sqrt{2} - \sqrt{2}i\).

#### Complex polynomials and factorisation

**A1248.** A. 3 − 2i
<!-- id: specialist-2-3-1 -->

Explanation: By the conjugate root theorem, non-real roots of real polynomials occur in conjugate pairs.

**A1249.** B. z² − 2z + 5
<!-- id: specialist-2-3-2 -->

Explanation: Sum of roots is 2 and product is 1 + 4 = 5, giving z² − 2z + 5.

**A1250.** C. −2 ± 3i
<!-- id: specialist-2-3-3 -->

Explanation: z = (−4 ± √(16 − 52))/2 = (−4 ± 6i)/2 = −2 ± 3i.

**A1251.** z = −1 ± 2i
<!-- id: specialist-2-3-4 -->

Explanation: z = (−2 ± √(4 − 20))/2 = (−2 ± 4i)/2. Alternatively, completing the square gives (z + 1)² = −4.

**A1252.** D. (z + 3i)(z − 3i)
<!-- id: specialist-2-3-5 -->

Explanation: z² + 9 = z² − (3i)², a difference of two squares.

**A1253.** A. −1 − 2i
<!-- id: specialist-2-3-6 -->

Explanation: By the remainder theorem, P(i) = −i − 2 − i + 1 = −1 − 2i.

**A1254.** B. at least one real root
<!-- id: specialist-2-3-7 -->

Explanation: Non-real roots come in conjugate pairs, so an odd-degree real polynomial always has at least one real root.

**A1255.** z = 1 + 2i and z = −1
<!-- id: specialist-2-3-8 -->

Explanation: The conjugate 1 + 2i is a root, giving the factor z² − 2z + 5; dividing gives (z² − 2z + 5)(z + 1).

**A1256.** C. 1, 2i, −2i
<!-- id: specialist-2-3-9 -->

Explanation: Grouping: z²(z − 1) + 4(z − 1) = (z − 1)(z² + 4).

**A1257.** D. 2
<!-- id: specialist-2-3-10 -->

Explanation: Substituting z = 2i: −8i − 4a + 8i + 8 = 0, so a = 2.

**A1258.** A. 2 ± i
<!-- id: specialist-2-3-11 -->

Explanation: Dividing gives (z − 1)(z² − 4z + 5), and z² − 4z + 5 = 0 gives z = 2 ± i.

**A1259.** z = 1 + 2i or z = −1 + 2i
<!-- id: specialist-2-3-12 -->

Explanation: Discriminant = (−4i)² + 20 = 4, so z = (4i ± 2)/2 = 2i ± 1.

**A1260.** B. z = i only (repeated root)
<!-- id: specialist-2-3-13 -->

Explanation: z² − 2iz − 1 = (z − i)², since (z − i)² = z² − 2iz + i² = z² − 2iz − 1.

**A1261.** C. (−2, 2)
<!-- id: specialist-2-3-14 -->

Explanation: The roots are 1 ± i, with sum 2 and product 2, so z² − 2z + 2 gives b = −2, c = 2.

**A1262.** D. exactly 4 roots, counted with multiplicity
<!-- id: specialist-2-3-15 -->

Explanation: By the fundamental theorem of algebra, a degree-n polynomial has exactly n roots over C, counting multiplicity.

**A1263.** (z − 2)(z + 2)(z − 2i)(z + 2i)
<!-- id: specialist-2-3-16 -->

Explanation: z⁴ − 16 = (z² − 4)(z² + 4), then factorise each quadratic over C.

**A1264.** A. ±4i
<!-- id: specialist-2-3-17 -->

Explanation: (4i)² = (−4i)² = −16.

**A1265.** B. 1 and 2 + i
<!-- id: specialist-2-3-18 -->

Explanation: Sum 1 + (2 + i) = 3 + i and product 1 × (2 + i) = 2 + i match the coefficients.

**A1266.** C. (z + 2)(z² − 2z + 4)
<!-- id: specialist-2-3-19 -->

Explanation: Sum of cubes: a³ + b³ = (a + b)(a² − ab + b²) with a = z, b = 2.

**A1267.** a = 0, b = 1, third root z = −2
<!-- id: specialist-2-3-20 -->

Explanation: The factor z² − 2z + 5 times (z + c) has constant term 5c = 10, so c = 2: (z² − 2z + 5)(z + 2) = z³ + z + 10.

**A1268.** D. z² − 2z + 2
<!-- id: specialist-2-3-21 -->

Explanation: 1 + i must also be a root, and (z − (1 − i))(z − (1 + i)) = (z − 1)² + 1 = z² − 2z + 2.

**A1269.** A. z⁴ − 2z³ + 3z² − 2z + 2
<!-- id: specialist-2-3-22 -->

Explanation: The conjugates −i and 1 − i are also roots, so P(z) = (z² + 1)(z² − 2z + 2) = z⁴ − 2z³ + 3z² − 2z + 2.

**A1270.** B. 1
<!-- id: specialist-2-3-23 -->

Explanation: Conjugates −2i and 3 + i are also roots, accounting for 4 roots; the fifth must be real.

**A1271.** z = i or z = −3i
<!-- id: specialist-2-3-24 -->

Explanation: Discriminant = (2i)² − 12 = −16, whose square roots are ±4i, so z = (−2i ± 4i)/2.

**A1272.** z = 2, 3i, −3i
<!-- id: specialist-2-3-25 -->

Explanation: P(2) = 8 − 8 + 18 − 18 = 0. Grouping gives z²(z − 2) + 9(z − 2) = (z − 2)(z² + 9).

**A1273.** \(a = -2\), \(b = 4\); the other roots are \(1 - i\) and \(-2\)
<!-- id: specialist-2-3-c1 -->

Explanation: Real coefficients mean \(1 - i\) is also a root. The \(z^2\) coefficient is 0, so the roots sum to 0: the third root is \(-2\). Then \(z^3 + az + b = (z^2 - 2z + 2)(z + 2) = z^3 - 2z + 4\).

#### Regions and loci in the complex plane

**A1274.** C. 2 − i
<!-- id: specialist-2-4-1 -->

Explanation: |z − (2 − i)| = 3 describes points 3 units from 2 − i.

**A1275.** D. y = −x
<!-- id: specialist-2-4-2 -->

Explanation: This is the perpendicular bisector of 1 and −i. Squaring gives (x − 1)² + y² = x² + (y + 1)², so −2x = 2y.

**A1276.** A. the ray y = x, x > 0
<!-- id: specialist-2-4-3 -->

Explanation: Arg(0) is undefined, so the origin is excluded; points with argument π/4 lie in the first quadrant on y = x.

**A1277.** y = −x
<!-- id: specialist-2-4-4 -->

Explanation: This is the perpendicular bisector of 1 + i and −1 − i. Squaring: (x − 1)² + (y − 1)² = (x + 1)² + (y + 1)² gives −4x − 4y = 0.

**A1278.** B. the pair of lines y = x and y = −x
<!-- id: specialist-2-4-5 -->

Explanation: Re(z²) = x² − y² = 0 gives y = ±x.

**A1279.** C. 2π
<!-- id: specialist-2-4-6 -->

Explanation: This is half of a disc of radius 2, so its area is (1/2)π(2)² = 2π.

**A1280.** D. centre −1 and radius 2
<!-- id: specialist-2-4-7 -->

Explanation: (x − 3)² + y² = 4(x² + y²) simplifies to x² + y² + 2x − 3 = 0, that is, (x + 1)² + y² = 4.

**A1281.** (x + 2)² + y² = 4: a circle with centre −2 and radius 2
<!-- id: specialist-2-4-8 -->

Explanation: (x − 2)² + y² = 4[(x + 1)² + y²] simplifies to 3x² + 12x + 3y² = 0, that is, x² + 4x + y² = 0.

**A1282.** A. the open half-plane above the line y = 2
<!-- id: specialist-2-4-9 -->

Explanation: Im(z) = y, and the strict inequality excludes the boundary line.

**A1283.** B. 0.5i
<!-- id: specialist-2-4-10 -->

Explanation: |0.5i − i| = 0.5 < 1. The points 1 + i and 2i are exactly 1 unit from i, so they are not inside the open disc.

**A1284.** C. the vertical ray x = 1, y > 0
<!-- id: specialist-2-4-11 -->

Explanation: Points z with z − 1 pointing straight up from 1 form a vertical ray starting at (1, 0), excluding that point.

**A1285.** A closed annulus centred at the origin with inner radius 1 and outer radius 3; area = 8π.
<!-- id: specialist-2-4-12 -->

Explanation: Area = π(3²) − π(1²) = 8π. Both boundary circles are included.

**A1286.** D. Re(z) = 1
<!-- id: specialist-2-4-13 -->

Explanation: This is the perpendicular bisector of −2 and 4, which is the vertical line through their midpoint, x = 1.

**A1287.** A. 7
<!-- id: specialist-2-4-14 -->

Explanation: The centre 3 + 4i is 5 from the origin; the farthest point on the circle is 5 + 2 = 7 away.

**A1288.** B. a circle centred at the origin with radius 3
<!-- id: specialist-2-4-15 -->

Explanation: z z̄ = |z|², so |z|² = 9 gives |z| = 3.

**A1289.** z = −1 + √3 i
<!-- id: specialist-2-4-16 -->

Explanation: The point is 2cis(2π/3) = 2(−1/2) + 2(√3/2)i.

**A1290.** C. y = 1
<!-- id: specialist-2-4-17 -->

Explanation: This is the perpendicular bisector of 0 and 2i, the horizontal line through i.

**A1291.** D. 3 + i
<!-- id: specialist-2-4-18 -->

Explanation: Arg(3 + i) = tan⁻¹(1/3) ≈ 0.32, which is within (−π/4, π/4). The arguments of 1 ± 2i have magnitude about 1.11 > π/4.

**A1292.** A. (x + 1)² + (y − 2)² = 5
<!-- id: specialist-2-4-19 -->

Explanation: |z − (−1 + 2i)| = √5 is a circle with centre (−1, 2) and radius √5.

**A1293.** 6
<!-- id: specialist-2-4-20 -->

Explanation: The centre 6 + 8i is |6 + 8i| = 10 from the origin; the closest point on the circle is 10 − 4 = 6 away.

**A1294.** B. 1
<!-- id: specialist-2-4-21 -->

Explanation: A ray from the origin meets a circle centred at the origin exactly once, at z = 2cis(π/3).

**A1295.** C. the ray y = −x − 1, x > 0
<!-- id: specialist-2-4-22 -->

Explanation: This ray starts at −i (excluded) and heads down to the right at angle −π/4, so y + 1 = −x with x > 0.

**A1296.** D. 3 ± 4i
<!-- id: specialist-2-4-23 -->

Explanation: With x = 3, x² + y² = 25 gives y = ±4.

**A1297.** xy = 4 (a rectangular hyperbola)
<!-- id: specialist-2-4-24 -->

Explanation: z² = x² − y² + 2xyi, so Im(z²) = 2xy = 8.

**A1298.** z = 0 and z = 2 + 2i
<!-- id: specialist-2-4-25 -->

Explanation: Substituting y = x: (x − 2)² + x² = 4 gives 2x² − 4x = 0, so x = 0 or x = 2.

**A1299.** A. \(y = -x\)
<!-- id: specialist-2-4-c1 -->

Explanation: It is the perpendicular bisector of the points \(2\) and \(-2i\): \((x - 2)^2 + y^2 = x^2 + (y + 2)^2\) simplifies to \(y = -x\).

### Functions & graphs

#### Rational functions and asymptotes

**A1300.** A. x = 3
<!-- id: specialist-3-1-1 -->

Explanation: The denominator is zero at x = 3 while the numerator is non-zero (7), so x = 3 is a vertical asymptote.

**A1301.** x² − 4x + 7 = (x − 2)² + 3, so y = x − 2 + 3/(x − 2). Vertical asymptote x = 2; oblique asymptote y = x − 2.
<!-- id: specialist-3-1-2 -->

Explanation: Polynomial division gives the oblique asymptote; the remainder term 3/(x − 2) → 0 as x → ±∞.

**A1302.** B. y = 2
<!-- id: specialist-3-1-3 -->

Explanation: y = 2 + 7/(x − 3), so as x → ±∞, y → 2.

**A1303.** dy/dx = (1 − x²)/(x² + 1)² = 0 at x = ±1. Local maximum (1, 1/2) and local minimum (−1, −1/2).
<!-- id: specialist-3-1-4 -->

Explanation: Use the quotient rule; the sign of 1 − x² changes from + to − at x = 1 and from − to + at x = −1.

**A1304.** C. y = x + 2
<!-- id: specialist-3-1-5 -->

Explanation: x² + 3x + 5 = (x + 1)(x + 2) + 3, so y = x + 2 + 3/(x + 1), and the fraction → 0 as x → ±∞.

**A1305.** D. (2, 4) and (−2, −4)
<!-- id: specialist-3-1-6 -->

Explanation: dy/dx = 1 − 4/x² = 0 gives x = ±2, and y(2) = 4, y(−2) = −4.

**A1306.** A. x = 2 and x = −2
<!-- id: specialist-3-1-7 -->

Explanation: x² − 4 = (x − 2)(x + 2) = 0 when x = ±2.

**A1307.** y = 3 + 2/(x + 1). Asymptotes: x = −1 and y = 3.
<!-- id: specialist-3-1-8 -->

Explanation: 3x + 5 = 3(x + 1) + 2.

**A1308.** B. (0, 1]
<!-- id: specialist-3-1-9 -->

Explanation: x² + 1 ≥ 1, so 0 < 1/(x² + 1) ≤ 1, with the maximum 1 attained at x = 0 and y → 0 never reached.

**A1309.** C. The line y = x + 1 with a hole at (1, 2)
<!-- id: specialist-3-1-10 -->

Explanation: (x² − 1)/(x − 1) = x + 1 for x ≠ 1, so the graph is the line with the point (1, 2) removed.

**A1310.** D. 1/∛2
<!-- id: specialist-3-1-11 -->

Explanation: dy/dx = 2x − 1/x² = 0 gives x³ = 1/2, so x = 1/∛2 ≈ 0.794.

**A1311.** k = 3
<!-- id: specialist-3-1-12 -->

Explanation: dy/dx = (x² − 2x − k)/(x − 1)²; setting the numerator to 0 at x = 3 gives 9 − 6 − k = 0, so k = 3.

**A1312.** A. x = −1
<!-- id: specialist-3-1-13 -->

Explanation: x² + 1/x = 0 gives x³ + 1 = 0, so x = −1.

**A1313.** B. x = 3 only
<!-- id: specialist-3-1-14 -->

Explanation: x² − x − 6 = (x − 3)(x + 2); the factor (x + 2) cancels, leaving a hole at x = −2 and an asymptote only at x = 3.

**A1314.** C. R \ {3}
<!-- id: specialist-3-1-15 -->

Explanation: 2/(x + 1) takes every real value except 0, so y takes every value except 3.

**A1315.** x = 2 or x = 1/2
<!-- id: specialist-3-1-16 -->

Explanation: x + 1/x = 5/2 gives 2x² − 5x + 2 = 0, i.e. (2x − 1)(x − 2) = 0.

**A1316.** D. y = x²
<!-- id: specialist-3-1-17 -->

Explanation: (x³ + 1)/x = x² + 1/x, and 1/x → 0, so the graph approaches the parabola y = x².

**A1317.** A. y = 1/(x + 2) + 1
<!-- id: specialist-3-1-18 -->

Explanation: y = 1/(x − h) + k has asymptotes x = h and y = k; here h = −2, k = 1.

**A1318.** B. 0
<!-- id: specialist-3-1-19 -->

Explanation: x + 9/x = 0 gives x² = −9, which has no real solutions.

**A1319.** y = 1 + 2/(x² − 1). Vertical asymptotes x = 1 and x = −1; horizontal asymptote y = 1; y-intercept (0, −1).
<!-- id: specialist-3-1-20 -->

Explanation: Write the function as 1 + 2/(x² − 1); the denominator is zero at x = ±1.

**A1320.** C. y = 2x
<!-- id: specialist-3-1-21 -->

Explanation: (2x² + 3)/x = 2x + 3/x and 3/x → 0 as x → ±∞.

**A1321.** D. −1/2
<!-- id: specialist-3-1-22 -->

Explanation: At x = 0, y = (0 − 1)/(0 + 2) = −1/2.

**A1322.** A. 2
<!-- id: specialist-3-1-23 -->

Explanation: dy/dx = 1 − 1/x² = 0 at x = 1, giving y = 2; this is a local minimum since d²y/dx² = 2/x³ > 0.

**A1323.** Stationary point: 2x + 8/x² = 0 gives x³ = −4, so x = −∛4 and y = 3∛16 (≈ (−1.59, 7.56)). x-intercept: x³ = 8, so (2, 0).
<!-- id: specialist-3-1-24 -->

Explanation: y = 4^(2/3) + 8/4^(1/3) = 4^(2/3) + 2·4^(2/3) = 3·4^(2/3) = 3∛16.

**A1324.** B. (2, ∞)
<!-- id: specialist-3-1-25 -->

Explanation: 1/(x − 1)² takes all positive values but never 0, so y > 2.

**A1325.** D. \(x = -1\) and \(y = 2x + 1\)
<!-- id: specialist-3-1-c1 -->

Explanation: Division gives \(2x + 1 - \frac{1}{x + 1}\): a vertical asymptote at \(x = -1\) and an oblique asymptote \(y = 2x + 1\).

#### Reciprocal circular functions

**A1326.** A. 2
<!-- id: specialist-3-2-1 -->

Explanation: cos(π/3) = 1/2, so sec(π/3) = 1/(1/2) = 2.

**A1327.** LHS = 1/cos²x + 1/sin²x = (sin²x + cos²x)/(sin²x cos²x) = 1/(sin²x cos²x) = sec²x cosec²x = RHS.
<!-- id: specialist-3-2-2 -->

Explanation: Combine over a common denominator and use sin²x + cos²x = 1.

**A1328.** B. √2
<!-- id: specialist-3-2-3 -->

Explanation: sin(π/4) = 1/√2, so cosec(π/4) = √2.

**A1329.** x = 7π/6 or x = 11π/6
<!-- id: specialist-3-2-4 -->

Explanation: cosec x = −2 means sin x = −1/2, which occurs in quadrants 3 and 4 with reference angle π/6.

**A1330.** C. √3
<!-- id: specialist-3-2-5 -->

Explanation: tan(π/6) = 1/√3, so cot(π/6) = √3.

**A1331.** D. R \ {(2k + 1)π/2, k ∈ Z}
<!-- id: specialist-3-2-6 -->

Explanation: sec x = 1/cos x is undefined where cos x = 0, i.e. at odd multiples of π/2.

**A1332.** A. (−∞, −1] ∪ [1, ∞)
<!-- id: specialist-3-2-7 -->

Explanation: Since 0 < |sin x| ≤ 1, |cosec x| ≥ 1, with ±1 attained at x = π/2 and 3π/2.

**A1333.** sec x = −√5/2 and cosec x = √5.
<!-- id: specialist-3-2-8 -->

Explanation: sec²x = 1 + tan²x = 1 + 1/4 = 5/4 and cos x < 0 in quadrant 2; cosec²x = 1 + cot²x = 5 and sin x > 0.

**A1334.** B. x = kπ, k ∈ Z
<!-- id: specialist-3-2-9 -->

Explanation: cot x = cos x/sin x is undefined where sin x = 0, i.e. at integer multiples of π.

**A1335.** C. π
<!-- id: specialist-3-2-10 -->

Explanation: sec has period 2π, so sec(2x) has period 2π/2 = π.

**A1336.** D. sec²θ
<!-- id: specialist-3-2-11 -->

Explanation: Dividing sin²θ + cos²θ = 1 by cos²θ gives tan²θ + 1 = sec²θ.

**A1337.** x = 0, π/3, 5π/3, 2π
<!-- id: specialist-3-2-12 -->

Explanation: Replace tan²x with sec²x − 1: sec²x − 3 sec x + 2 = 0, so sec x = 1 or 2, i.e. cos x = 1 or 1/2.

**A1338.** A. −5/4
<!-- id: specialist-3-2-13 -->

Explanation: sec²x = 1 + 9/16 = 25/16, and cos x < 0 in the third quadrant, so sec x = −5/4.

**A1339.** B. −12/5
<!-- id: specialist-3-2-14 -->

Explanation: cos x = 12/13 in the fourth quadrant, so cot x = (12/13)/(−5/13) = −12/5.

**A1340.** C. 1
<!-- id: specialist-3-2-15 -->

Explanation: From 1 + cot²x = cosec²x, the difference is 1.

**A1341.** Local minimum (0, 1), local maximum (π, −1); asymptote x = π/2.
<!-- id: specialist-3-2-16 -->

Explanation: sec x has turning points where cos x = ±1 and asymptotes where cos x = 0.

**A1342.** D. 4π
<!-- id: specialist-3-2-17 -->

Explanation: Period = 2π ÷ (1/2) = 4π; the coefficient 3 is a dilation from the x-axis and does not affect period.

**A1343.** A. x = π/3, 5π/3
<!-- id: specialist-3-2-18 -->

Explanation: sec x = 2 means cos x = 1/2, which occurs in quadrants 1 and 4.

**A1344.** B. (−∞, −1] ∪ [3, ∞)
<!-- id: specialist-3-2-19 -->

Explanation: 2 sec x ∈ (−∞, −2] ∪ [2, ∞); adding 1 gives (−∞, −1] ∪ [3, ∞).

**A1345.** tan x
<!-- id: specialist-3-2-20 -->

Explanation: (1/cos x − cos x)/sin x = (1 − cos²x)/(cos x sin x) = sin²x/(sin x cos x) = tan x.

**A1346.** C. −1
<!-- id: specialist-3-2-21 -->

Explanation: tan(3π/4) = −1, so cot(3π/4) = −1.

**A1347.** D. −2/√3
<!-- id: specialist-3-2-22 -->

Explanation: cos(7π/6) = −√3/2, so sec(7π/6) = −2/√3.

**A1348.** A. tan x
<!-- id: specialist-3-2-23 -->

Explanation: sin x × 1/cos x = sin x/cos x = tan x.

**A1349.** a = 3, b = 2
<!-- id: specialist-3-2-24 -->

Explanation: Period 2π/b = π gives b = 2; at x = 0, sec 0 = 1 so y = a = 3.

**A1350.** B. 2
<!-- id: specialist-3-2-25 -->

Explanation: cot x = 1 means tan x = 1, giving x = π/4 and 5π/4.

**A1351.** \(x = 0\) or \(x = \frac{\pi}{4}\)
<!-- id: specialist-3-2-c1 -->

Explanation: Use \(\sec^2 x = 1 + \tan^2 x\): \(\tan^2 x - \tan x = 0\), so \(\tan x(\tan x - 1) = 0\), giving \(\tan x = 0\) or \(1\).

#### Inverse circular functions

**A1352.** A. π/6
<!-- id: specialist-3-3-1 -->

Explanation: sin⁻¹ has range [−π/2, π/2], and sin(π/6) = 1/2.

**A1353.** 7/9
<!-- id: specialist-3-3-2 -->

Explanation: Let θ = sin⁻¹(1/3); cos 2θ = 1 − 2 sin²θ = 1 − 2/9 = 7/9.

**A1354.** B. 2π/3
<!-- id: specialist-3-3-3 -->

Explanation: cos⁻¹ has range [0, π]; cos(2π/3) = −1/2.

**A1355.** Domain [0, 2]; range [0, 2π].
<!-- id: specialist-3-3-4 -->

Explanation: Require −1 ≤ 1 − x ≤ 1, giving 0 ≤ x ≤ 2; cos⁻¹ has range [0, π], doubled to [0, 2π].

**A1356.** C. −π/4
<!-- id: specialist-3-3-5 -->

Explanation: tan⁻¹ has range (−π/2, π/2); tan(−π/4) = −1.

**A1357.** D. [0, π]
<!-- id: specialist-3-3-6 -->

Explanation: cos is restricted to [0, π] to define its inverse, so this is the range of cos⁻¹.

**A1358.** x = √3/6 (= 1/(2√3))
<!-- id: specialist-3-3-8 -->

Explanation: 2x = tan(π/6) = 1/√3, so x = 1/(2√3) = √3/6.

**A1359.** B. (−π, 2π)
<!-- id: specialist-3-3-9 -->

Explanation: tan⁻¹ x ∈ (−π/2, π/2); multiplying by 3 gives (−3π/2, 3π/2), then adding π/2 gives (−π, 2π).

**A1360.** C. 4/5
<!-- id: specialist-3-3-10 -->

Explanation: sin⁻¹(3/5) is in [−π/2, π/2] where cos ≥ 0, so cos = √(1 − 9/25) = 4/5.

**A1361.** D. 12/13
<!-- id: specialist-3-3-11 -->

Explanation: cos⁻¹(−5/13) lies in (π/2, π) where sin > 0, so sin = √(1 − 25/169) = 12/13.

**A1362.** Let θ = tan⁻¹x, θ ∈ (−π/2, π/2), so cos θ > 0 and sec θ = √(1 + x²). Then sin θ = tan θ cos θ = x/√(1 + x²).
<!-- id: specialist-3-3-12 -->

Explanation: Marking tip: must justify the positive square root using the range of tan⁻¹.

**A1363.** A. π/6
<!-- id: specialist-3-3-13 -->

Explanation: sin(5π/6) = 1/2, and the angle in [−π/2, π/2] with sine 1/2 is π/6.

**A1364.** B. π/3
<!-- id: specialist-3-3-14 -->

Explanation: cos(−π/3) = 1/2, and the angle in [0, π] with cosine 1/2 is π/3.

**A1365.** C. √(1 − x²)/x
<!-- id: specialist-3-3-15 -->

Explanation: If θ = cos⁻¹x then cos θ = x and sin θ = √(1 − x²) (θ ∈ [0, π/2)), so tan θ = √(1 − x²)/x.

**A1366.** tan(sum) = (2 + 3)/(1 − 2×3) = −1. Both angles lie in (π/4, π/2), so the sum lies in (π/2, π); hence tan⁻¹2 + tan⁻¹3 = 3π/4.
<!-- id: specialist-3-3-16 -->

Explanation: Use the compound angle formula for tan, then choose the angle in the correct interval.

**A1367.** D. [−3, 3]
<!-- id: specialist-3-3-17 -->

Explanation: Require −1 ≤ x/3 ≤ 1, so −3 ≤ x ≤ 3.

**A1368.** A. [−π, π]
<!-- id: specialist-3-3-18 -->

Explanation: sin⁻¹ x ∈ [−π/2, π/2], so 2 sin⁻¹ x ∈ [−π, π].

**A1369.** B. π/12
<!-- id: specialist-3-3-19 -->

Explanation: tan⁻¹(√3) = π/3 and tan⁻¹(1) = π/4; π/3 − π/4 = π/12.

**A1370.** π/3. sin(2π/3) = √3/2, and sin⁻¹ returns a value in [−π/2, π/2]; 2π/3 is outside this range.
<!-- id: specialist-3-3-20 -->

Explanation: sin⁻¹(sin x) = x only for x ∈ [−π/2, π/2].

**A1371.** C. π/2
<!-- id: specialist-3-3-21 -->

Explanation: If sin⁻¹x = θ then cos(π/2 − θ) = x with π/2 − θ ∈ [0, π], so cos⁻¹x = π/2 − θ.

**A1372.** D. √5
<!-- id: specialist-3-3-22 -->

Explanation: With tan θ = 2 and θ ∈ (−π/2, π/2), sec²θ = 1 + 4 = 5 and sec θ > 0, so sec θ = √5.

**A1373.** A. √3/2
<!-- id: specialist-3-3-23 -->

Explanation: x = sin(π/3) = √3/2.

**A1374.** Domain [−√2, √2]; range [−π/2, π/2].
<!-- id: specialist-3-3-24 -->

Explanation: Require −1 ≤ x² − 1 ≤ 1, i.e. 0 ≤ x² ≤ 2; x² − 1 takes all values in [−1, 1], so the full range of sin⁻¹ is achieved.

**A1375.** B. y = π/2 and y = −π/2
<!-- id: specialist-3-3-25 -->

Explanation: As x → ∞, tan⁻¹ x → π/2, and as x → −∞, tan⁻¹ x → −π/2.

**A1376.** A. a = 3, b = 4
<!-- id: specialist-3-3-26 -->

Explanation: The domain is −1 ≤ x/b ≤ 1, so −b ≤ x ≤ b and b = 4. At the right endpoint sin⁻¹(1) = π/2, so aπ/2 = 3π/2 and a = 3.

**A1377.** C. \([0, 1]\)
<!-- id: specialist-3-3-c1 -->

Explanation: Need \(-1 \le 2x - 1 \le 1\), so \(0 \le x \le 1\).

#### Compound and double angle identities

**A1378.** A. (√6 + √2)/4
<!-- id: specialist-3-4-1 -->

Explanation: sin(45° + 30°) = sin45 cos30 + cos45 sin30 = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4.

**A1379.** LHS = (sin A cos B + cos A sin B) + (sin A cos B − cos A sin B) = 2 sin A cos B = RHS.
<!-- id: specialist-3-4-2 -->

Explanation: Expand both compound angle formulas; the cos A sin B terms cancel.

**A1380.** B. (√2 − √6)/4
<!-- id: specialist-3-4-3 -->

Explanation: cos(60° + 45°) = cos60 cos45 − sin60 sin45 = √2/4 − √6/4.

**A1381.** x = 0, 2π/3, 4π/3, 2π
<!-- id: specialist-3-4-4 -->

Explanation: 2cos²x − cos x − 1 = 0 gives (2cos x + 1)(cos x − 1) = 0, so cos x = 1 or cos x = −1/2.

**A1382.** C. 2 − √3
<!-- id: specialist-3-4-5 -->

Explanation: tan(π/4 − π/6) = (1 − 1/√3)/(1 + 1/√3) = (√3 − 1)/(√3 + 1) = 2 − √3.

**A1383.** D. 2 sin x cos x
<!-- id: specialist-3-4-6 -->

Explanation: This is the double angle formula from sin(x + x) = sin x cos x + cos x sin x.

**A1384.** A. 1 − 2cos²x
<!-- id: specialist-3-4-7 -->

Explanation: cos 2x = 2cos²x − 1, so 1 − 2cos²x = −cos 2x.

**A1385.** x = 0, π/3, π, 5π/3, 2π
<!-- id: specialist-3-4-8 -->

Explanation: 2 sin x cos x − sin x = 0 gives sin x(2cos x − 1) = 0, so sin x = 0 or cos x = 1/2. Do not divide by sin x.

**A1386.** B. −24/25
<!-- id: specialist-3-4-9 -->

Explanation: cos x = −4/5 in quadrant 2, so sin 2x = 2(3/5)(−4/5) = −24/25.

**A1387.** C. 7/25
<!-- id: specialist-3-4-10 -->

Explanation: cos 2x = 1 − 2 sin²x = 1 − 18/25 = 7/25 (independent of the quadrant).

**A1388.** D. −4/3
<!-- id: specialist-3-4-11 -->

Explanation: tan 2x = 2 tan x/(1 − tan²x) = 4/(1 − 4) = −4/3.

**A1389.** cos(π/8) = √(2 + √2)/2
<!-- id: specialist-3-4-12 -->

Explanation: cos²(π/8) = (1 + cos(π/4))/2 = (2 + √2)/4; take the positive root since π/8 is in quadrant 1.

**A1390.** A. cos(6x)
<!-- id: specialist-3-4-13 -->

Explanation: cos²A − sin²A = cos 2A with A = 3x.

**A1391.** B. cos x
<!-- id: specialist-3-4-14 -->

Explanation: sin x cos(π/2) + cos x sin(π/2) = cos x.

**A1392.** C. cos x cos y + sin x sin y
<!-- id: specialist-3-4-15 -->

Explanation: This is the compound angle formula for the cosine of a difference.

**A1393.** 56/65
<!-- id: specialist-3-4-16 -->

Explanation: cos A = 3/5 and sin B = 12/13; sin(A + B) = (4/5)(5/13) + (3/5)(12/13) = 20/65 + 36/65 = 56/65.

**A1394.** D. 1/√2
<!-- id: specialist-3-4-17 -->

Explanation: 2 sin A cos A = sin 2A = sin(π/4) = 1/√2.

**A1395.** A. 1/2
<!-- id: specialist-3-4-18 -->

Explanation: sin x cos x = (1/2) sin 2x, whose maximum is 1/2.

**A1396.** B. √2 sin(x + π/4)
<!-- id: specialist-3-4-19 -->

Explanation: √2 sin(x + π/4) = √2(sin x · 1/√2 + cos x · 1/√2) = sin x + cos x.

**A1397.** LHS = 2 sin x cos x/(1 + 2cos²x − 1) = 2 sin x cos x/(2cos²x) = sin x/cos x = tan x = RHS.
<!-- id: specialist-3-4-20 -->

Explanation: Choose the form cos 2x = 2cos²x − 1 so the 1s cancel.

**A1398.** C. tan²x
<!-- id: specialist-3-4-21 -->

Explanation: 1 − cos 2x = 2 sin²x and 1 + cos 2x = 2 cos²x, so the ratio is tan²x.

**A1399.** D. 2/3
<!-- id: specialist-3-4-22 -->

Explanation: cos 2x = 2cos²x − 1, so cos²x = (1 + 1/3)/2 = 2/3.

**A1400.** A. 1
<!-- id: specialist-3-4-23 -->

Explanation: tan(A + B) = (1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1.

**A1401.** cos(2x + x) = cos 2x cos x − sin 2x sin x = (2cos²x − 1)cos x − 2 sin²x cos x = 2cos³x − cos x − 2(1 − cos²x)cos x = 4cos³x − 3cos x.
<!-- id: specialist-3-4-24 -->

Explanation: Use the compound angle formula then replace sin²x with 1 − cos²x.

**A1402.** B. 3 sin x − 4 sin³x
<!-- id: specialist-3-4-25 -->

Explanation: sin(2x + x) = sin 2x cos x + cos 2x sin x = 2 sin x(1 − sin²x) + (1 − 2sin²x) sin x = 3 sin x − 4 sin³x.

**A1403.** B. \(\dfrac{\sqrt{6} + \sqrt{2}}{4}\)
<!-- id: specialist-3-4-c1 -->

Explanation: \(\cos\left(\frac{\pi}{3} - \frac{\pi}{4}\right) = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} = \frac{\sqrt{2}}{4} + \frac{\sqrt{6}}{4}\).

### Integration techniques & applications

#### Integration by substitution

**A1404.** A. (x² + 1)⁵/5 + c
<!-- id: specialist-4-1-1 -->

Explanation: Let u = x² + 1, du = 2x dx, so the integral is ∫u⁴ du = u⁵/5 + c.

**A1405.** B. ½e^(x²) + c
<!-- id: specialist-4-1-2 -->

Explanation: With u = x², du = 2x dx, so ∫x e^(x²) dx = ½∫e^u du = ½e^(x²) + c.

**A1406.** C. ¼sin⁴(x) + c
<!-- id: specialist-4-1-3 -->

Explanation: Let u = sin(x), du = cos(x) dx, giving ∫u³ du = u⁴/4 + c.

**A1407.** (2/9)(x³ − 1)^(3/2) + c
<!-- id: specialist-4-1-4 -->

Explanation: With u = x³ − 1, du = 3x² dx: ⅓∫u^(1/2) du = ⅓ × ⅔u^(3/2) = (2/9)u^(3/2). Award a mark for the correct substitution and one for the coefficient.

**A1408.** D. −log_{e}|cos(x)| + c
<!-- id: specialist-4-1-5 -->

Explanation: tan(x) = sin(x)/cos(x); with u = cos(x), du = −sin(x) dx, so the integral is −∫du/u = −log_{e}|cos(x)| + c.

**A1409.** A. 1/8
<!-- id: specialist-4-1-6 -->

Explanation: Let u = 1 − x², du = −2x dx; terminals 1 → 0, so the integral is ½∫₀¹ u³ du = ½ × ¼ = 1/8.

**A1410.** B. ¼∫(u^(3/2) − u^(1/2)) du
<!-- id: specialist-4-1-7 -->

Explanation: x = (u − 1)/2 and dx = du/2, so the integrand becomes ((u − 1)/2)√u × ½ = ¼(u^(3/2) − u^(1/2)).

**A1411.** ½log_{e}(2)
<!-- id: specialist-4-1-8 -->

Explanation: With u = x² + 1 (terminals 1 to 2), the integral is ½∫₁² du/u = ½log_{e}(2).

**A1412.** C. 1/3
<!-- id: specialist-4-1-9 -->

Explanation: Let u = cos(x), du = −sin(x) dx; terminals 1 → 0, giving ∫₀¹ u² du = 1/3.

**A1413.** D. ½(log_{e}(x))² + c
<!-- id: specialist-4-1-10 -->

Explanation: Let u = log_{e}(x), du = dx/x, so the integral is ∫u du = u²/2 + c.

**A1414.** A. log_{e}|x³ + 4| + c
<!-- id: specialist-4-1-11 -->

Explanation: The numerator is exactly the derivative of the denominator, so the integral is log_{e}|x³ + 4| + c.

**A1415.** (2/5)(x + 1)^(5/2) − (2/3)(x + 1)^(3/2) + c
<!-- id: specialist-4-1-12 -->

Explanation: x = u − 1, so the integral is ∫(u^(3/2) − u^(1/2)) du = (2/5)u^(5/2) − (2/3)u^(3/2) + c; remember to substitute back in terms of x.

**A1416.** B. ½∫₁⁵ u⁻² du
<!-- id: specialist-4-1-13 -->

Explanation: x dx = ½du and the terminals change from x = 0, 2 to u = 1, 5.

**A1417.** C. ½tan²(x)
<!-- id: specialist-4-1-14 -->

Explanation: Let u = tan(x), du = sec²(x) dx, so ∫u du = u²/2.

**A1418.** D. log_{e}(1 + eˣ) + c
<!-- id: specialist-4-1-15 -->

Explanation: Let u = 1 + eˣ, du = eˣ dx, so ∫du/u = log_{e}(1 + eˣ) + c (1 + eˣ > 0). The tan⁻¹ form applies to eˣ/(1 + e^(2x)).

**A1419.** e − 1
<!-- id: specialist-4-1-16 -->

Explanation: Let u = sin(x): terminals 0 to 1, so ∫₀¹ eᵘ du = e − 1.

**A1420.** A. 1/3
<!-- id: specialist-4-1-17 -->

Explanation: With u = log_{e}(x), terminals 0 → 1, the integral is ∫₀¹ u² du = 1/3.

**A1421.** B. 1/(2cos²(x)) + c
<!-- id: specialist-4-1-18 -->

Explanation: Let u = cos(x), du = −sin(x) dx: −∫u⁻³ du = u⁻²/2 + c = 1/(2cos²(x)) + c.

**A1422.** C. u = x³ − 1
<!-- id: specialist-4-1-19 -->

Explanation: du/dx = 3x², which matches the x² factor outside the root, leaving ⅓∫√u du.

**A1423.** −cos(x) + ⅓cos³(x) + c
<!-- id: specialist-4-1-20 -->

Explanation: With u = cos(x), du = −sin(x) dx: −∫(1 − u²) du = −u + u³/3 + c.

**A1424.** D. 1
<!-- id: specialist-4-1-21 -->

Explanation: The integrand is sec(x)tan(x), whose antiderivative is sec(x): sec(π/3) − sec(0) = 2 − 1 = 1.

**A1425.** A. u = 0 and u = 8
<!-- id: specialist-4-1-22 -->

Explanation: When x = 1, u = 0; when x = 3, u = 9 − 1 = 8.

**A1426.** B. −1/(1 + sin(x)) + c
<!-- id: specialist-4-1-23 -->

Explanation: Let u = 1 + sin(x), du = cos(x) dx, so ∫u⁻² du = −u⁻¹ + c.

**A1427.** x/2 + ¼sin(2x) + c
<!-- id: specialist-4-1-24 -->

Explanation: Use cos²(x) = ½(1 + cos(2x)), then integrate term by term: ½x + ¼sin(2x) + c.

**A1428.** 2log_{e}(3/2)
<!-- id: specialist-4-1-25 -->

Explanation: du = dx/(2√x), so dx/√x = 2du; terminals become 2 and 3, giving 2∫₂³ du/u = 2log_{e}(3/2) = log_{e}(9/4).

**A1429.** \(\dfrac{2}{5}(x - 1)^{5/2} + \dfrac{2}{3}(x - 1)^{3/2} + c\)
<!-- id: specialist-4-1-c1 -->

Explanation: \(x = u + 1\) and \(dx = du\): \(\int (u + 1)u^{1/2}\,du = \int (u^{3/2} + u^{1/2})\,du = \frac{2}{5}u^{5/2} + \frac{2}{3}u^{3/2} + c\). Replace \(x\) as well as \(dx\).

#### Partial fractions integration

**A1430.** A. 1/3
<!-- id: specialist-4-2-1 -->

Explanation: 1 = A(x + 2) + B(x − 1); substituting x = 1 gives 1 = 3A, so A = 1/3.

**A1431.** C. A/(x − 1) + B/(x − 1)² + C/(x + 4)
<!-- id: specialist-4-2-3 -->

Explanation: A repeated linear factor (x − 1)² requires terms over both (x − 1) and (x − 1)².

**A1432.** 4/(5(x + 1)) + (9 − 4x)/(5(x² + 4))
<!-- id: specialist-4-2-4 -->

Explanation: From x + 5 = A(x² + 4) + (Bx + C)(x + 1): x = −1 gives A = 4/5; x² coefficients give B = −4/5; constants give 5 = 4A + C, so C = 9/5.

**A1433.** D. A/(x + 1) + (Bx + C)/(x² + 4)
<!-- id: specialist-4-2-5 -->

Explanation: An irreducible quadratic factor needs a linear numerator Bx + C; x² + 4 cannot be factorised over R.

**A1434.** A. log_{e}(4/3)
<!-- id: specialist-4-2-6 -->

Explanation: 1/(x(x − 1)) = 1/(x − 1) − 1/x, so the value is [log_{e}|x − 1| − log_{e}|x|]₂³ = (log_{e}2 − log_{e}3) + log_{e}2 = log_{e}(4/3).

**A1435.** B. 1/(x + 1) + 2/(x − 1)
<!-- id: specialist-4-2-7 -->

Explanation: 3x + 1 = A(x − 1) + B(x + 1): x = 1 gives B = 2, x = −1 gives A = 1.

**A1436.** (4/5)log_{e}|x + 1| − (2/5)log_{e}(x² + 4) + (9/10)tan⁻¹(x/2) + c
<!-- id: specialist-4-2-8 -->

Explanation: Split (9 − 4x)/(5(x² + 4)) into −(4/5)·x/(x² + 4), giving a log term, and (9/5)·1/(x² + 4), giving (9/5)(1/2)tan⁻¹(x/2).

**A1437.** C. x²/2 + x + 2log_{e}|x − 1| + c
<!-- id: specialist-4-2-9 -->

Explanation: Division gives (x² + 1)/(x − 1) = x + 1 + 2/(x − 1), which then integrates term by term.

**A1438.** D. log_{e}|(x − 3)/(x + 2)| + c
<!-- id: specialist-4-2-10 -->

Explanation: 5/((x + 2)(x − 3)) = 1/(x − 3) − 1/(x + 2).

**A1439.** A. A = 1, B = −1, C = −1
<!-- id: specialist-4-2-11 -->

Explanation: 1 = A(x + 1)² + Bx(x + 1) + Cx: x = 0 gives A = 1, x = −1 gives C = −1, and the x² coefficient gives A + B = 0, so B = −1.

**A1440.** log_{e}(9/2)
<!-- id: specialist-4-2-12 -->

Explanation: (x + 1)/(x(x − 1)) = −1/x + 2/(x − 1); [2log_{e}|x − 1| − log_{e}|x|]₂⁴ = (2log_{e3} − log_{e}4) − (0 − log_{e}2) = log_{e}(9/2).

**A1441.** B. log_{e}|x| − log_{e}|x + 1| + 1/(x + 1) + c
<!-- id: specialist-4-2-13 -->

Explanation: Using 1/x − 1/(x + 1) − 1/(x + 1)², the last term integrates to +1/(x + 1).

**A1442.** C. 2log_{e}(4/3)
<!-- id: specialist-4-2-14 -->

Explanation: 2/((x + 1)(x + 2)) = 2/(x + 1) − 2/(x + 2); evaluating gives 2log_{e2} − 2log_{e3} + 2log_{e2} = 2log_{e}(4/3).

**A1443.** D. divide, since the numerator's degree is not less than the denominator's
<!-- id: specialist-4-2-15 -->

Explanation: Partial fractions apply directly only to proper rational functions; division gives x + 4x/(x² − 4).

**A1444.** x + ½log_{e}|(x − 1)/(x + 1)| + c
<!-- id: specialist-4-2-16 -->

Explanation: Divide first: x²/(x² − 1) = 1 + 1/(x² − 1) = 1 + ½(1/(x − 1) − 1/(x + 1)).

**A1445.** A. log_{e}(x² + 3x + 5) + c
<!-- id: specialist-4-2-17 -->

Explanation: The numerator is the derivative of the denominator, and x² + 3x + 5 > 0 for all x, so no modulus is needed.

**A1446.** B. −1/(x + 1) + 2/(x + 2)
<!-- id: specialist-4-2-18 -->

Explanation: x = A(x + 2) + B(x + 1): x = −1 gives A = −1; x = −2 gives B = 2.

**A1447.** C. 2log_{e}|x + 2| − log_{e}|x + 1| + c
<!-- id: specialist-4-2-19 -->

Explanation: Using −1/(x + 1) + 2/(x + 2), integrate each term to a logarithm.

**A1448.** 2log_{e}(3/2) (equivalently log_{e}(9/4))
<!-- id: specialist-4-2-20 -->

Explanation: 4/((x + 1)(x + 3)) = 2/(x + 1) − 2/(x + 3); evaluating gives (2log_{e2} − 2log_{e4}) − (0 − 2log_{e3}) = 2log_{e}(3/2).

**A1449.** D. 4/5
<!-- id: specialist-4-2-21 -->

Explanation: Substituting x = −1 into x + 5 = A(x² + 4) + (Bx + C)(x + 1) gives 4 = 5A.

**A1450.** A. ¼log_{e}(5/3)
<!-- id: specialist-4-2-22 -->

Explanation: 1/(x² − 4) = ¼(1/(x − 2) − 1/(x + 2)), so the value is ¼[log_{e}|(x − 2)/(x + 2)|]₃⁴ = ¼(log_{e}(1/3) − log_{e}(1/5)) = ¼log_{e}(5/3).

**A1451.** B. (1/100)log_{e}(P/(100 − P)) + c
<!-- id: specialist-4-2-23 -->

Explanation: 1/(P(100 − P)) = (1/100)(1/P + 1/(100 − P)), and ∫1/(100 − P) dP = −log_{e}(100 − P).

**A1452.** 3log_{e}|x − 1| − 2/(x − 1) + c
<!-- id: specialist-4-2-24 -->

Explanation: (3x − 1)/(x − 1)² = 3/(x − 1) + 2/(x − 1)², since 3(x − 1) + 2 = 3x − 1; the second term integrates to −2/(x − 1).

**A1453.** log_{e}(N/(1 − N)) + c
<!-- id: specialist-4-2-25 -->

Explanation: Combining gives ((1 − N) + N)/(N(1 − N)) = 1/(N(1 − N)). Integrating: log_{e} N − log_{e}(1 − N) + c. Watch the sign from the chain rule on 1 − N.

**A1454.** B. 7
<!-- id: specialist-4-2-26 -->

Explanation: 2/(x² − 1) = 1/(x − 1) − 1/(x + 1), so the integral is log_{e}((a − 1)/(a + 1)) − log_{e}(2/4) = log_{e}(2(a − 1)/(a + 1)). Setting 2(a − 1)/(a + 1) = 3/2 gives 4a − 4 = 3a + 3, so a = 7.

**A1455.** C. \(\frac{1}{2}\log_e\left|\dfrac{x - 1}{x + 1}\right| + c\)
<!-- id: specialist-4-2-c1 -->

Explanation: \(\frac{1}{x^2 - 1} = \frac{1}{2}\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right)\), which integrates to \(\frac{1}{2}\log_e\left|\frac{x - 1}{x + 1}\right| + c\).

#### Inverse circular function integrals

**A1456.** A. sin⁻¹(x/2) + c
<!-- id: specialist-4-3-1 -->

Explanation: Standard form ∫1/√(a² − x²) dx = sin⁻¹(x/a) + c with a = 2; there is no 1/a factor for the sin⁻¹ form.

**A1457.** B. ⅓tan⁻¹(x/3) + c
<!-- id: specialist-4-3-2 -->

Explanation: Standard form ∫a/(a² + x²) dx = tan⁻¹(x/a), so ∫1/(9 + x²) dx = (1/3)tan⁻¹(x/3) + c.

**A1458.** C. π/4
<!-- id: specialist-4-3-3 -->

Explanation: [tan⁻¹(x)]₀¹ = tan⁻¹(1) − 0 = π/4.

**A1459.** π/(4√3) = √3π/12
<!-- id: specialist-4-3-4 -->

Explanation: (1/√3)[tan⁻¹(x/√3)]₀^(√3) = (1/√3)tan⁻¹(1) = π/(4√3).

**A1460.** D. π/6
<!-- id: specialist-4-3-5 -->

Explanation: [sin⁻¹(x/3)]₀^(3/2) = sin⁻¹(1/2) = π/6.

**A1461.** A. cos⁻¹(x) + c
<!-- id: specialist-4-3-6 -->

Explanation: d/dx cos⁻¹(x) = −1/√(1 − x²).

**A1462.** B. ⅓sin⁻¹(3x) + c
<!-- id: specialist-4-3-7 -->

Explanation: d/dx sin⁻¹(3x) = 3/√(1 − 9x²), so a factor of 1/3 is needed.

**A1463.** log_{e}(x² + 1) + 3tan⁻¹(x) + c
<!-- id: specialist-4-3-8 -->

Explanation: Split into 2x/(x² + 1), which gives log_{e}(x² + 1), and 3/(x² + 1), which gives 3tan⁻¹(x).

**A1464.** C. ½tan⁻¹((x + 1)/2) + c
<!-- id: specialist-4-3-9 -->

Explanation: Completing the square gives (x + 1)² + 4, so a = 2 and the integral is (1/2)tan⁻¹((x + 1)/2) + c.

**A1465.** D. π/2
<!-- id: specialist-4-3-10 -->

Explanation: 4 × ½[tan⁻¹(x/2)]₀² = 2tan⁻¹(1) = π/2.

**A1466.** A. sin⁻¹((x + 2)/3) + c
<!-- id: specialist-4-3-11 -->

Explanation: 5 − 4x − x² = 9 − (x + 2)², so it is the sin⁻¹ form with a = 3 and x replaced by x + 2.

**A1467.** ½tan⁻¹((x − 3)/2) + c
<!-- id: specialist-4-3-12 -->

Explanation: Complete the square: x² − 6x + 13 = (x − 3)² + 4, then use the tan⁻¹ form with a = 2.

**A1468.** B. ½tan⁻¹(2x) + c
<!-- id: specialist-4-3-13 -->

Explanation: d/dx tan⁻¹(2x) = 2/(1 + 4x²), so divide by 2.

**A1469.** C. x/(1 + x²)
<!-- id: specialist-4-3-14 -->

Explanation: d/dx ½log_{e}(1 + x²) = ½ × 2x/(1 + x²) = x/(1 + x²); 1/(1 + x²) instead gives tan⁻¹(x).

**A1470.** D. ½log_{e}(x² + 1) + tan⁻¹(x) + c
<!-- id: specialist-4-3-15 -->

Explanation: Split into x/(x² + 1) + 1/(x² + 1): a log term and an inverse tangent term.

**A1471.** π/4
<!-- id: specialist-4-3-16 -->

Explanation: [sin⁻¹(x/√2)]₀¹ = sin⁻¹(1/√2) = π/4.

**A1472.** A. 2π/3
<!-- id: specialist-4-3-17 -->

Explanation: 6 × ⅓[tan⁻¹(x/3)]₀^(3√3) = 2tan⁻¹(√3) = 2π/3.

**A1473.** B. (−5, 5)
<!-- id: specialist-4-3-18 -->

Explanation: We need 25 − x² > 0 (strictly, since it is in the denominator), so −5 < x < 5.

**A1474.** C. 3tan⁻¹(x − 2) + c
<!-- id: specialist-4-3-19 -->

Explanation: This is 3 × the standard 1/(1 + u²) form with u = x − 2, du = dx.

**A1475.** −√(1 − x²) + 2sin⁻¹(x) + c
<!-- id: specialist-4-3-20 -->

Explanation: Split: ∫x/√(1 − x²) dx = −√(1 − x²) (using u = 1 − x²) and ∫2/√(1 − x²) dx = 2sin⁻¹(x).

**A1476.** D. π/3
<!-- id: specialist-4-3-21 -->

Explanation: [sin⁻¹(x/2)]₋₁¹ = π/6 − (−π/6) = π/3.

**A1477.** A. ¼tan⁻¹(x/2) + c
<!-- id: specialist-4-3-22 -->

Explanation: 1/(2x² + 8) = ½ × 1/(x² + 4), and ∫1/(x² + 4) dx = ½tan⁻¹(x/2), giving ¼tan⁻¹(x/2) + c.

**A1478.** B. ½sin⁻¹(2x/3) + c
<!-- id: specialist-4-3-23 -->

Explanation: √(9 − 4x²) = 2√(9/4 − x²), so the integral is ½sin⁻¹(x/(3/2)) = ½sin⁻¹(2x/3) + c.

**A1479.** π/2 − 1
<!-- id: specialist-4-3-24 -->

Explanation: The derivative is sin⁻¹(x) + x/√(1 − x²) − x/√(1 − x²) = sin⁻¹(x). Evaluating: (π/2 + 0) − (0 + 1) = π/2 − 1.

**A1480.** π/8
<!-- id: specialist-4-3-25 -->

Explanation: du = 2x dx, terminals 0 to 1: ½∫₀¹ 1/(1 + u²) du = ½ × π/4 = π/8.

**A1481.** D. \(\frac{\pi}{8}\)
<!-- id: specialist-4-3-c1 -->

Explanation: \(\int \frac{1}{4 + x^2}\,dx = \frac{1}{2}\tan^{-1}\left(\frac{x}{2}\right)\), so the value is \(\frac{1}{2} \times \frac{\pi}{4} = \frac{\pi}{8}\).

#### Volumes, arc length and surface area

**A1482.** A. 8π
<!-- id: specialist-4-4-1 -->

Explanation: V = π∫₀⁴ (√x)² dx = π∫₀⁴ x dx = π × 8 = 8π.

**A1483.** B. π/5
<!-- id: specialist-4-4-2 -->

Explanation: V = π∫₀¹ x⁴ dx = π/5. A common error is to integrate x² instead of y² = x⁴.

**A1484.** C. π∫₀⁴ y dy
<!-- id: specialist-4-4-3 -->

Explanation: Rotating about the y-axis uses V = π∫x² dy, and x² = y, with y from 0 to 4.

**A1485.** π²/2
<!-- id: specialist-4-4-4 -->

Explanation: V = π∫₀^π sin²(x) dx = (π/2)∫₀^π (1 − cos(2x)) dx = (π/2)(π) = π²/2.

**A1486.** D. π∫₋ᵣʳ (r² − x²) dx
<!-- id: specialist-4-4-5 -->

Explanation: V = π∫y² dx = π∫₋ᵣʳ (r² − x²) dx = 4πr³/3; integrating only from 0 to r gives a hemisphere.

**A1487.** A. (8/27)(10√10 − 1)
<!-- id: specialist-4-4-6 -->

Explanation: dy/dx = (3/2)√x, so L = ∫₀⁴ √(1 + 9x/4) dx = (8/27)[(1 + 9x/4)^(3/2)]₀⁴ = (8/27)(10√10 − 1) ≈ 9.07.

**A1488.** B. 2π∫ₐᵇ y√(1 + (dy/dx)²) dx
<!-- id: specialist-4-4-7 -->

Explanation: Each element of arc length ds sweeps out a band of circumference 2πy, so S = 2π∫y ds.

**A1489.** 14/3
<!-- id: specialist-4-4-8 -->

Explanation: dy/dx = √x, so L = ∫₀³ √(1 + x) dx = (2/3)[(1 + x)^(3/2)]₀³ = (2/3)(8 − 1) = 14/3.

**A1490.** C. 36π
<!-- id: specialist-4-4-9 -->

Explanation: V = π∫₀³ 4x² dx = 4π × 9 = 36π, matching ⅓πr²h with r = 6, h = 3.

**A1491.** D. 2√5
<!-- id: specialist-4-4-10 -->

Explanation: L = ∫₀² √(1 + 2²) dx = 2√5, consistent with the distance between (0, 1) and (2, 5).

**A1492.** A. 2π/15
<!-- id: specialist-4-4-11 -->

Explanation: V = π∫₀¹ (x² − x⁴) dx = π(1/3 − 1/5) = 2π/15. Squaring the difference (x − x²)² instead gives the incorrect π/30.

**A1493.** 13π/3
<!-- id: specialist-4-4-12 -->

Explanation: y√(1 + 1/(4x)) = √(x + 1/4), so S = 2π∫₀² √(x + 1/4) dx = (4π/3)[(9/4)^(3/2) − (1/4)^(3/2)] = (4π/3)(26/8) = 13π/3.

**A1494.** B. 36π
<!-- id: specialist-4-4-13 -->

Explanation: y√(1 + (y')²) simplifies to 3, so S = 2π∫₋₃³ 3 dx = 36π = 4π(3)².

**A1495.** C. π(e² − 1)/2
<!-- id: specialist-4-4-14 -->

Explanation: V = π∫₀¹ e^(2x) dx = (π/2)(e² − 1).

**A1496.** D. π
<!-- id: specialist-4-4-15 -->

Explanation: V = π∫₀^(π/4) sec²(x) dx = π[tan(x)]₀^(π/4) = π.

**A1497.** 64π/15
<!-- id: specialist-4-4-16 -->

Explanation: The curves meet at x = 0 and x = 2. V = π∫₀² ((2x)² − (x²)²) dx = π(32/3 − 32/5) = 64π/15.

**A1498.** A. π(e⁴ − 1)/2
<!-- id: specialist-4-4-17 -->

Explanation: x = eʸ, so V = π∫₀² e^(2y) dy = (π/2)(e⁴ − 1).

**A1499.** B. 4/3
<!-- id: specialist-4-4-18 -->

Explanation: dy/dx = x√(x² + 2), so 1 + (dy/dx)² = x⁴ + 2x² + 1 = (x² + 1)², giving L = ∫₀¹ (x² + 1) dx = 4/3.

**A1500.** C. 2√5π
<!-- id: specialist-4-4-19 -->

Explanation: S = 2π∫₀¹ 2x√5 dx = 2√5π, which matches πrl with r = 2 and l = √5.

**A1501.** 162π cm³ ≈ 508.9 cm³
<!-- id: specialist-4-4-20 -->

Explanation: x² = 4y, so V = π∫₀⁹ 4y dy = 2π × 81 = 162π ≈ 508.9 cm³.

**A1502.** D. 2π/3
<!-- id: specialist-4-4-21 -->

Explanation: V = π∫₁³ x⁻² dx = π[−1/x]₁³ = π(1 − 1/3) = 2π/3. Forgetting to square y gives πlog_{e}(3).

**A1503.** A. ∫₀^π √(1 + cos²(x)) dx
<!-- id: specialist-4-4-22 -->

Explanation: L = ∫√(1 + (dy/dx)²) dx with dy/dx = cos(x).

**A1504.** B. 15π/2 m³
<!-- id: specialist-4-4-23 -->

Explanation: x² = 4 − y, so V = π∫₀³ (4 − y) dy = π(12 − 9/2) = 15π/2 m³.

**A1505.** log_{e}(√2 + 1)
<!-- id: specialist-4-4-24 -->

Explanation: dy/dx = −tan(x), so √(1 + tan²(x)) = sec(x) and L = [log_{e}|sec(x) + tan(x)|]₀^(π/4) = log_{e}(√2 + 1) ≈ 0.881.

**A1506.** (π/27)(10√10 − 1)
<!-- id: specialist-4-4-25 -->

Explanation: S = 2π∫₀¹ x³√(1 + 9x⁴) dx; with u = 1 + 9x⁴, du = 36x³ dx: (2π/36)(2/3)[u^(3/2)]₁¹⁰ = (π/27)(10√10 − 1) ≈ 3.56.

**A1507.** \(\frac{14}{3}\)
<!-- id: specialist-4-4-c1 -->

Explanation: \(\frac{dy}{dx} = x^{1/2}\), so \(L = \int_0^3 \sqrt{1 + x}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^3 = \frac{2}{3}(8 - 1) = \frac{14}{3}\).

#### Integration by parts

**A1508.** B. \(\displaystyle\int u\frac{dv}{dx}\,dx = uv - \int v\frac{du}{dx}\,dx\)
<!-- id: specialist-4-5-1 -->

Explanation: Integrate the product rule \(\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}\) and rearrange. The second integral is subtracted.

**A1509.** D. \(xe^{x} - e^{x} + c\)
<!-- id: specialist-4-5-2 -->

Explanation: Let \(u = x\) and \(\frac{dv}{dx} = e^x\). Then the integral is \(xe^x - \int e^x\,dx = xe^x - e^x + c\). Adding the second integral instead gives \(xe^x + e^x\).

**A1510.** B. \(x\sin(x) + \cos(x) + c\)
<!-- id: specialist-4-5-3 -->

Explanation: With \(u = x\) and \(\frac{dv}{dx} = \cos(x)\): \(x\sin(x) - \int\sin(x)\,dx = x\sin(x) + \cos(x) + c\). Watch the sign when integrating \(\sin(x)\).

**A1511.** A. \(u = \log_e(x)\) and \(\dfrac{dv}{dx} = x^3\)
<!-- id: specialist-4-5-4 -->

Explanation: Differentiating \(\log_e(x)\) gives \(\frac{1}{x}\), which leaves \(\int\frac{x^3}{4}\,dx\). Every other choice leaves an integral that still contains a logarithm.

**A1512.** A. \(x\log_e(x) - x + c\)
<!-- id: specialist-4-5-5 -->

Explanation: Write the integrand as \(1 \times \log_e(x)\), with \(u = \log_e(x)\) and \(\frac{dv}{dx} = 1\): \(x\log_e(x) - \int 1\,dx\). The option \(\frac{1}{x}\) is the derivative, not the integral.

**A1513.** A. \(\dfrac{e^2 + 1}{4}\)
<!-- id: specialist-4-5-6 -->

Explanation: \(\left[\frac{1}{2}xe^{2x} - \frac{1}{4}e^{2x}\right]_0^1 = \frac{1}{4}e^2 + \frac{1}{4}\). Leaving out the lower terminal gives \(\frac{e^2}{4}\).

**A1514.** C. \(1\)
<!-- id: specialist-4-5-7 -->

Explanation: \(\left[-x\cos(x) + \sin(x)\right]_0^{\pi/2} = (0 + 1) - 0 = 1\).

**A1515.** A. 3
<!-- id: specialist-4-5-8 -->

Explanation: Each use lowers the power of \(x\) by one: \(x^3 \to x^2 \to x \to 1\). After three uses only \(\int e^x\,dx\) is left.

**A1516.** A. \(\dfrac{e^2 + 1}{4}\)
<!-- id: specialist-4-5-9 -->

Explanation: \(\left[\frac{x^2}{2}\log_e(x) - \frac{x^2}{4}\right]_1^e = \frac{e^2}{4} + \frac{1}{4}\). At \(x = 1\) the logarithm is zero but \(-\frac{x^2}{4}\) is not.

**A1517.** A. 2
<!-- id: specialist-4-5-10 -->

Explanation: By parts, \(\left[xf(x)\right]_0^1 - \int_0^1 f(x)\,dx = f(1) - 3 = 5 - 3 = 2\). The value of \(f(0)\) isn't needed, because it is multiplied by 0. For example, \(5 - 2 = 3\) comes from integrating \(f'(x)\) and ignoring the \(x\).

**A1518.** \(-\dfrac{x}{3}\cos(3x) + \dfrac{1}{9}\sin(3x) + c\)
<!-- id: specialist-4-5-11 -->

Explanation: 1 mark for \(u = x\), \(v = -\frac{1}{3}\cos(3x)\) in the correct formula, 1 mark for the answer: \(-\frac{x}{3}\cos(3x) + \frac{1}{3}\int\cos(3x)\,dx\). A common slip is losing one of the factors of \(\frac{1}{3}\).

**A1519.** \(-e^{-x}(x^2 + 2x + 2) + c\)
<!-- id: specialist-4-5-12 -->

Explanation: 1 mark for the first use: \(-x^2e^{-x} + \int 2xe^{-x}\,dx\). 1 mark for the second: \(\int 2xe^{-x}\,dx = -2xe^{-x} - 2e^{-x}\). 1 mark for combining them. Keep the integral in brackets so its sign carries through.

**A1520.** \(\dfrac{\pi}{4} - \dfrac{1}{2}\log_e(2)\)
<!-- id: specialist-4-5-13 -->

Explanation: 1 mark for \(u = \tan^{-1}(x)\), \(\frac{dv}{dx} = 1\); 1 mark for \(\left[x\tan^{-1}(x)\right]_0^1 - \int_0^1\frac{x}{1 + x^2}\,dx\); 1 mark for \(\frac{\pi}{4} - \left[\frac{1}{2}\log_e(1 + x^2)\right]_0^1\) evaluated. The second integral is a logarithm, not another inverse tangent.

**A1521.** \(\dfrac{\pi(e^2 + 1)}{4}\) cubic units
<!-- id: specialist-4-5-14 -->

Explanation: 1 mark for \(V = \pi\int_0^1 xe^{2x}\,dx\), 1 mark for \(\pi\left[\frac{1}{2}xe^{2x} - \frac{1}{4}e^{2x}\right]_0^1\), 1 mark for the value. Square the whole function: \((\sqrt{x}\,e^x)^2 = xe^{2x}\).

**A1522.** \(1 - 3e^{-2}\) m, about 0.59 m
<!-- id: specialist-4-5-15 -->

Explanation: 1 mark for \(x = \int_0^2 te^{-t}\,dt\), 1 mark for \(\left[-te^{-t} - e^{-t}\right]_0^2\), 1 mark for \(-3e^{-2} + 1\). At \(t = 0\) the antiderivative is \(-1\), not 0.

**A1523.** \(\dfrac{1}{2}e^{x}\left(\sin(x) + \cos(x)\right) + c\)
<!-- id: specialist-4-5-c1 -->

Explanation: Let \(I\) be the integral. 1 mark for \(I = e^x\sin(x) - \int e^x\sin(x)\,dx\), 1 mark for \(I = e^x\sin(x) + e^x\cos(x) - I\), 1 mark for solving \(2I = e^x(\sin(x) + \cos(x))\). Keep the same choice of \(u\) both times, or the second step undoes the first.

### Differential equations

#### Separable first-order differential equations

**A1524.** A. y = Ae^(x³)
<!-- id: specialist-5-1-1 -->

Explanation: Separate: ∫(1/y) dy = ∫3x² dx gives log_{e}|y| = x³ + c, so y = Ae^(x³).

**A1525.** B. 6
<!-- id: specialist-5-1-2 -->

Explanation: log_{e}|y| = log_{e}|x| + c gives y = Ax; y(1) = 3 gives A = 3, so y(2) = 6.

**A1526.** C. y = log_{e}(x + 1)
<!-- id: specialist-5-1-3 -->

Explanation: e^y dy = dx gives e^y = x + c; y(0) = 0 gives c = 1, so y = log_{e}(x + 1).

**A1527.** D. dy/dx = xy + x
<!-- id: specialist-5-1-4 -->

Explanation: xy + x factorises as x(y + 1), a product of a function of x and a function of y.

**A1528.** A. 45
<!-- id: specialist-5-1-5 -->

Explanation: y = 5e^(2x), so y(log_{e} 3) = 5e^(2 log_{e} 3) = 5 × 9 = 45.

**A1529.** B. y = tan(x)
<!-- id: specialist-5-1-6 -->

Explanation: ∫ 1/(1 + y²) dy = ∫ dx gives tan⁻¹(y) = x + c with c = 0, so y = tan(x).

**A1530.** C. 3
<!-- id: specialist-5-1-7 -->

Explanation: y dy = x dx gives y² = x² + 4, so y = √(5 + 4) = 3.

**A1531.** D. y = e^(−x²)
<!-- id: specialist-5-1-8 -->

Explanation: d/dx e^(−x²) = −2x e^(−x²) = −2xy.

**A1532.** A. log_{e}(2)/5
<!-- id: specialist-5-1-9 -->

Explanation: P = P₀e^(kt) with e^(5k) = 2 gives k = log_{e}(2)/5.

**A1533.** B. 1/8
<!-- id: specialist-5-1-10 -->

Explanation: 90 years is three half-lives, so the fraction remaining is (1/2)³ = 1/8.

**A1534.** C. y = −log_{e}(1 − x²/2)
<!-- id: specialist-5-1-11 -->

Explanation: e^(−y) dy = x dx gives −e^(−y) = x²/2 + c; c = −1, so e^(−y) = 1 − x²/2 and y = −log_{e}(1 − x²/2).

**A1535.** D. y = 1/(1 − x)
<!-- id: specialist-5-1-12 -->

Explanation: ∫ y^(−2) dy = ∫ dx gives −1/y = x + c; c = −1, so y = 1/(1 − x).

**A1536.** A. x < 1
<!-- id: specialist-5-1-13 -->

Explanation: The solution has a vertical asymptote at x = 1, and the interval must contain the initial point x = 0, so it is x < 1.

**A1537.** B. 2e
<!-- id: specialist-5-1-14 -->

Explanation: log_{e}|y| = sin(x) + c gives y = 2e^(sin x), so y(π/2) = 2e¹ = 2e.

**A1538.** C. 7
<!-- id: specialist-5-1-15 -->

Explanation: y − 3 = Ae^x with A = 2, so y = 3 + 2e^x and y(log_{e} 2) = 3 + 4 = 7.

**A1539.** D. x² + y² = 9
<!-- id: specialist-5-1-16 -->

Explanation: y dy = −x dx gives y²/2 = −x²/2 + c, so x² + y² = 9, a circle of radius 3.

**A1540.** A. 10
<!-- id: specialist-5-1-17 -->

Explanation: ∫ V^(−1/2) dV = ∫ −2 dt gives 2√V = −2t + 20, so √V = 10 − t, which is 0 at t = 10.

**A1541.** B. y = x
<!-- id: specialist-5-1-18 -->

Explanation: e^y dy = e^x dx gives e^y = e^x + c; y(0) = 0 gives c = 0, so y = x.

**A1542.** ∫ y^(−2) dy = ∫ x dx gives −1/y = x²/2 + c. y(0) = 1 gives c = −1, so y = 2/(2 − x²), valid for −√2 < x < √2.
<!-- id: specialist-5-1-19 -->

Explanation: Check: the constant must be found before rearranging; award marks for separation, integration, constant and final form.

**A1543.** dy/dx = 6e^(2x). Also 2y + 2 = 2(3e^(2x) − 1) + 2 = 6e^(2x). Since both sides are equal, y = 3e^(2x) − 1 is a solution.
<!-- id: specialist-5-1-20 -->

Explanation: Verification requires substituting into both sides and showing they are identical.

**A1544.** ∫ 1/(1 + y) dy = ∫ 1/x dx gives log_{e}|1 + y| = log_{e}(x) + c, so 1 + y = Ax. y(1) = 1 gives A = 2, so y = 2x − 1.
<!-- id: specialist-5-1-21 -->

Explanation: Check by substitution: dy/dx = 2 and (1 + 2x − 1)/x = 2.

**A1545.** N = 500e^(kt) with e^(2k) = 3, so k = log_{e}(3)/2 and N = 500 × 3^(t/2). For 10 000: 3^(t/2) = 20, so t = 2 log_{e}(20)/log_{e}(3) ≈ 5.45 hours.
<!-- id: specialist-5-1-22 -->

Explanation: Exact value of k should be kept until the final calculation to avoid rounding error.

**A1546.** ∫ y^(−1/2) dy = ∫ 4x dx gives 2√y = 2x² + c. y(0) = 1 gives c = 2, so √y = x² + 1 and y = (x² + 1)².
<!-- id: specialist-5-1-23 -->

Explanation: Check: dy/dx = 4x(x² + 1) = 4x√y.

**A1547.** ∫ 1/(y − 1) dy = ∫ 2x dx gives log_{e}|y − 1| = x² + c, so y − 1 = Ae^(x²). y(0) = 4 gives A = 3, so y = 1 + 3e^(x²).
<!-- id: specialist-5-1-24 -->

Explanation: Check: dy/dx = 6x e^(x²) = 2x(3e^(x²)) = 2x(y − 1).

**A1548.** e^y dy = x dx gives e^y = x²/2 + c. y(0) = 0 gives c = 1, so y = log_{e}(x²/2 + 1).
<!-- id: specialist-5-1-25 -->

Explanation: Valid for all real x since x²/2 + 1 > 0.

**A1549.** \(y = 2e^{x^2/2}\)
<!-- id: specialist-5-1-c1 -->

Explanation: Separate: \(\int \frac{dy}{y} = \int x\,dx\), so \(\log_e|y| = \frac{x^2}{2} + c\). With \(y(0) = 2\): \(y = 2e^{x^2/2}\).

#### Logistic growth models

**A1550.** B. 2000
<!-- id: specialist-5-2-1 -->

Explanation: In dP/dt = rP(1 − P/K) the carrying capacity is K = 2000.

**A1551.** C. 1000
<!-- id: specialist-5-2-2 -->

Explanation: The rate rP − rP²/K is maximised at P = K/2 = 1000.

**A1552.** D. 200 per unit time
<!-- id: specialist-5-2-3 -->

Explanation: At P = K/2, dP/dt = rK/4 = 0.4 × 2000/4 = 200.

**A1553.** A. P = 2000/(1 + 9e^(−0.4t))
<!-- id: specialist-5-2-4 -->

Explanation: P = K/(1 + Ae^(−rt)) with A = (K − P₀)/P₀ = 1800/200 = 9.

**A1554.** B. 2.5 log_{e}(9)
<!-- id: specialist-5-2-5 -->

Explanation: 1 + 9e^(−0.4t) = 2 gives e^(0.4t) = 9, so t = log_{e}(9)/0.4 = 2.5 log_{e}(9) ≈ 5.49.

**A1555.** C. 500
<!-- id: specialist-5-2-6 -->

Explanation: dN/dt = 0 for N = 500 (non-zero), and dN/dt < 0 for N > 500, so K = 500.

**A1556.** D. 10
<!-- id: specialist-5-2-7 -->

Explanation: 0.02N(500 − N) = 0.02 × 500 × N(1 − N/500) = 10N(1 − N/500).

**A1557.** A. decreases and approaches K
<!-- id: specialist-5-2-8 -->

Explanation: For P > K, dP/dt < 0, and P = K is a stable equilibrium, so P decreases towards K.

**A1558.** B. P = 0 and P = 600
<!-- id: specialist-5-2-9 -->

Explanation: Setting dP/dt = 0 gives P = 0 or 1 − P/600 = 0, i.e. P = 600.

**A1559.** C. 800
<!-- id: specialist-5-2-10 -->

Explanation: As t → ∞, e^(−0.5t) → 0, so P → 800.

**A1560.** D. 300
<!-- id: specialist-5-2-11 -->

Explanation: P(0) = 1200/(1 + 3) = 300.

**A1561.** A. dP/dt = 0.5P(1 − P/1000)
<!-- id: specialist-5-2-12 -->

Explanation: The solution K/(1 + Ae^(−rt)) corresponds to r = 0.5 and K = 1000.

**A1562.** B. dN/dt = kN(1200 − N)
<!-- id: specialist-5-2-13 -->

Explanation: A rate jointly proportional to N and 1200 − N is the product kN(1200 − N), a logistic model.

**A1563.** C. (1/K)(1/P + 1/(K − P))
<!-- id: specialist-5-2-14 -->

Explanation: (1/K)((K − P) + P)/(P(K − P)) = (1/K) × K/(P(K − P)) = 1/(P(K − P)).

**A1564.** D. 3453
<!-- id: specialist-5-2-15 -->

Explanation: P = 5000/(1 + 9e^(−0.6t)), so P(5) = 5000/(1 + 9e^(−3)) ≈ 5000/1.448 ≈ 3453.

**A1565.** A. dP/dt = rP (exponential growth)
<!-- id: specialist-5-2-16 -->

Explanation: If P/K ≈ 0 then 1 − P/K ≈ 1, giving dP/dt ≈ rP.

**A1566.** B. (1/2)log_{e}(7/3)
<!-- id: specialist-5-2-17 -->

Explanation: A = 350/50 = 7; 100 = 400/(1 + 7e^(−2r)) gives e^(−2r) = 3/7, so r = (1/2)log_{e}(7/3) ≈ 0.424.

**A1567.** C. 150
<!-- id: specialist-5-2-18 -->

Explanation: 0.4 × 1500 × (1 − 0.75) = 600 × 0.25 = 150.

**A1568.** Using partial fractions, (1/P + 1/(1000 − P)) dP = 0.5 dt, so log_{e}(P/(1000 − P)) = 0.5t + c. With P(0) = 100, P/(1000 − P) = (1/9)e^(0.5t), giving P = 1000/(1 + 9e^(−0.5t)).
<!-- id: specialist-5-2-19 -->

Explanation: Check: P(0) = 1000/10 = 100 and P → 1000 as t → ∞.

**A1569.** 1 + 9e^(−0.5t) = 10/9, so 9e^(−0.5t) = 1/9 and e^(−0.5t) = 1/81. Thus t = 2 log_{e}(81) = 8 log_{e}(3) ≈ 8.79.
<!-- id: specialist-5-2-20 -->

Explanation: Exact form required; 2 log_{e}(81) is equally acceptable.

**A1570.** Let f(P) = rP − rP²/K. f′(P) = r − 2rP/K = 0 gives P = K/2. f″(P) = −2r/K < 0, so this is a maximum, with maximum rate rK/4.
<!-- id: specialist-5-2-21 -->

Explanation: This corresponds to the point of inflection on the P–t logistic curve.

**A1571.** r = 0.0001 × 10 000 = 1, K = 10 000, A = 9990/10 = 999, so N = 10 000/(1 + 999e^(−t)). N = 5000 when 999e^(−t) = 1, so t = log_{e}(999) ≈ 6.91 days.
<!-- id: specialist-5-2-22 -->

Explanation: Students should identify r and K before applying the standard solution.

**A1572.** 2P − 0.01P² = 2P(1 − P/200), so r = 2, K = 200. A = (200 − 50)/50 = 3, giving P = 200/(1 + 3e^(−2t)).
<!-- id: specialist-5-2-23 -->

Explanation: Factorising to logistic form is the key step.

**A1573.** r is the intrinsic (per-capita) growth rate when the population is small and resources are unlimited. K is the carrying capacity: the maximum population the environment can sustain long-term, where births and deaths balance.
<!-- id: specialist-5-2-24 -->

Explanation: Both parameters must be interpreted in context for full marks.

**A1574.** A = 800/200 = 4. 400 = 1000/(1 + 4e^(−3r)) gives 1 + 4e^(−3r) = 2.5, so e^(−3r) = 3/8 and r = (1/3)log_{e}(8/3) ≈ 0.327.
<!-- id: specialist-5-2-25 -->

Explanation: Check: 1000/(1 + 4 × 0.375) = 1000/2.5 = 400.

**A1575.** D. 250
<!-- id: specialist-5-2-c1 -->

Explanation: \(\frac{dP}{dt}\) is a quadratic in \(P\) with roots 0 and 500, so it is greatest at \(P = 250\), half the carrying capacity.

#### Euler's method and slope fields

**A1576.** C. 1.1
<!-- id: specialist-5-3-1 -->

Explanation: y₁ = y₀ + h f(x₀, y₀) = 1 + 0.1(0 + 1) = 1.1.

**A1577.** D. 1.22
<!-- id: specialist-5-3-2 -->

Explanation: y₁ = 1.1; y₂ = 1.1 + 0.1(0.1 + 1.1) = 1.22.

**A1578.** A. 5.5
<!-- id: specialist-5-3-3 -->

Explanation: y₁ = 3 + 0.5(2) = 4; y₂ = 4 + 0.5(3) = 5.5 (the exact value is 6).

**A1579.** B. concave up
<!-- id: specialist-5-3-4 -->

Explanation: Tangent lines lie below a concave-up curve, so each Euler step falls below the true solution.

**A1580.** C. decreases, approximately halving
<!-- id: specialist-5-3-5 -->

Explanation: Euler's method is first-order: the global error is approximately proportional to h.

**A1581.** D. yₙ₊₁ = yₙ + h f(xₙ, yₙ)
<!-- id: specialist-5-3-6 -->

Explanation: Each step moves along the tangent: change in y = gradient × step size.

**A1582.** A. 2.25
<!-- id: specialist-5-3-7 -->

Explanation: Each step multiplies by 1.5: 1 → 1.5 → 2.25.

**A1583.** B. 5/6
<!-- id: specialist-5-3-8 -->

Explanation: y₁ = 0 + 0.5(1) = 0.5; y₂ = 0.5 + 0.5(1/1.5) = 0.5 + 1/3 = 5/6.

**A1584.** C. 2.4
<!-- id: specialist-5-3-9 -->

Explanation: y₁ = 2 + 0.2(1 × 2) = 2.4.

**A1585.** D. dy/dx = x² − 1
<!-- id: specialist-5-3-10 -->

Explanation: If dy/dx depends only on x, the slope is constant along each vertical line.

**A1586.** A. dy/dx = y(2 − y)
<!-- id: specialist-5-3-11 -->

Explanation: If dy/dx depends only on y, the slope is constant along each horizontal line.

**A1587.** B. 7
<!-- id: specialist-5-3-12 -->

Explanation: 4 − 3(−1) = 4 + 3 = 7.

**A1588.** C. y = x/2
<!-- id: specialist-5-3-13 -->

Explanation: Horizontal segments require dy/dx = 0, i.e. x − 2y = 0, so y = x/2.

**A1589.** D. is an equilibrium solution with horizontal segments
<!-- id: specialist-5-3-14 -->

Explanation: dy/dx = 0 when y = 1, so y = 1 is a constant (equilibrium) solution.

**A1590.** A. circles centred at the origin
<!-- id: specialist-5-3-15 -->

Explanation: Separating gives x² + y² = c, a family of circles centred at the origin.

**A1591.** B. increases and approaches 4
<!-- id: specialist-5-3-16 -->

Explanation: For 0 < y < 4, dy/dx > 0, and y = 4 is a stable equilibrium.

**A1592.** C. 1
<!-- id: specialist-5-3-17 -->

Explanation: On y = x + 1, y − x = 1, so every segment there has gradient 1.

**A1593.** D. 17.2
<!-- id: specialist-5-3-18 -->

Explanation: y₁ = 10 + 0.2(20) = 14; y₂ = 14 + 0.2(16) = 17.2.

**A1594.** y₁ = 1 + 0.1(0 + 1) = 1.1; y₂ = 1.1 + 0.1(0.01 + 1.1) = 1.211; y₃ = 1.211 + 0.1(0.04 + 1.211) = 1.3361. So y(0.3) ≈ 1.3361.
<!-- id: specialist-5-3-19 -->

Explanation: Set out each step clearly with xₙ and yₙ; rounding too early loses accuracy.

**A1595.** Underestimate. The exact solution y = e^x has d²y/dx² = e^x > 0, so it is concave up and the tangent-line steps lie below the curve.
<!-- id: specialist-5-3-20 -->

Explanation: Must link concavity to the position of tangent lines.

**A1596.** Segments are horizontal along y = 0 and y = 3 (equilibrium solutions). Gradients are positive for 0 < y < 3 and negative for y > 3 and y < 0. Slopes depend only on y, so they are identical along any horizontal line; y = 3 is stable and y = 0 unstable.
<!-- id: specialist-5-3-21 -->

Explanation: Mention equilibria, sign of the gradient in each region and independence from x.

**A1597.** y₁ = 0 + 0.5(1) = 0.5; y₂ = 0.5 + 0.5(1/1.25) = 0.9. Exact y(1) = tan⁻¹(1) = π/4 ≈ 0.785, so Euler overestimates by about 0.115.
<!-- id: specialist-5-3-22 -->

Explanation: The overestimate occurs because the solution is concave down for x > 0.

**A1598.** At (3, 2): 3/2 = 1.5. At (−3, 2): −3/2 = −1.5. Gradients at (x, y) and (−x, y) are negatives, so the slope field is symmetric (a reflection) about the y-axis.
<!-- id: specialist-5-3-23 -->

Explanation: Also undefined (vertical segments) along y = 0.

**A1599.** Each step multiplies by 1 + 0.25 × 2 = 1.5, so y(1) ≈ 1.5⁴ = 5.0625. Exact value e² ≈ 7.389, so the error ≈ 2.33, about 31.5% of the exact value.
<!-- id: specialist-5-3-24 -->

Explanation: Percentage error = |exact − approx|/exact × 100%.

**A1600.** y₁ = 2 + 0.5 log_{e}(1) = 2; y₂ = 2 + 0.5 log_{e}(1.5) ≈ 2 + 0.2027 = 2.20.
<!-- id: specialist-5-3-25 -->

Explanation: Note the first step adds nothing because log_{e}(1) = 0.

**A1601.** \(y(0.2) \approx 1.22\)
<!-- id: specialist-5-3-c1 -->

Explanation: \(y_1 = 1 + 0.1(0 + 1) = 1.1\); \(y_2 = 1.1 + 0.1(0.1 + 1.1) = 1.22\). Use the updated \(x\) and \(y\) values in the second step.

#### Mixing problems and rate models

**A1602.** D. dQ/dt = 2 − Q/25
<!-- id: specialist-5-4-1 -->

Explanation: Rate in = 0.5 × 4 = 2 kg/min; rate out = (Q/100) × 4 = Q/25 kg/min.

**A1603.** A. 50 kg
<!-- id: specialist-5-4-2 -->

Explanation: Setting dQ/dt = 0 gives Q = 50; this equals 0.5 kg/L × 100 L.

**A1604.** B. Q = 50(1 − e^(−t/25))
<!-- id: specialist-5-4-3 -->

Explanation: ∫ 1/(50 − Q) dQ = ∫ (1/25) dt gives 50 − Q = 50e^(−t/25).

**A1605.** C. V = 200 + 2t
<!-- id: specialist-5-4-4 -->

Explanation: Net flow is 5 − 3 = 2 L/min, so V = 200 + 2t.

**A1606.** D. dQ/dt = 1 − 3Q/(200 + 2t)
<!-- id: specialist-5-4-5 -->

Explanation: Rate in = 0.2 × 5 = 1 kg/min; concentration = Q/(200 + 2t), so rate out = 3Q/(200 + 2t).

**A1607.** A. Q = 50e^(−t/25)
<!-- id: specialist-5-4-6 -->

Explanation: dQ/dt = −20Q/500 = −Q/25, so Q = 50e^(−t/25).

**A1608.** B. 17.3 minutes
<!-- id: specialist-5-4-7 -->

Explanation: e^(−t/25) = 1/2 gives t = 25 log_{e}(2) ≈ 17.3 minutes.

**A1609.** C. 0.5 kg/L
<!-- id: specialist-5-4-8 -->

Explanation: Q → 50 kg in 100 L, giving 0.5 kg/L, the concentration of the inflow.

**A1610.** D. the rate at which salt leaves the tank, in g/min
<!-- id: specialist-5-4-9 -->

Explanation: Rate out = concentration × outflow rate, measured in g/min.

**A1611.** A. 50 minutes
<!-- id: specialist-5-4-10 -->

Explanation: V = 100 − 2t = 0 when t = 50.

**A1612.** B. 25°C
<!-- id: specialist-5-4-11 -->

Explanation: T = 25 + Ae^(−0.1t) → 25 as t → ∞, the ambient temperature.

**A1613.** C. 25 mg
<!-- id: specialist-5-4-12 -->

Explanation: dA/dt = 5 − 0.2A = 0 gives A = 25.

**A1614.** D. 5 log_{e}(5) hours
<!-- id: specialist-5-4-13 -->

Explanation: A = 25(1 − e^(−0.2t)); 20 = 25(1 − e^(−0.2t)) gives e^(−0.2t) = 0.2, so t = 5 log_{e}(5) ≈ 8.05 h.

**A1615.** A. 16 minutes
<!-- id: specialist-5-4-14 -->

Explanation: 2√h = −0.5t + 8, so √h = 4 − t/4, which is zero at t = 16.

**A1616.** B. 31.6 kg
<!-- id: specialist-5-4-15 -->

Explanation: Q(25) = 50(1 − e^(−1)) ≈ 50 × 0.632 = 31.6 kg.

**A1617.** C. 40 minutes
<!-- id: specialist-5-4-16 -->

Explanation: V = 60 + t reaches 100 when t = 40.

**A1618.** D. Q = 100 − 80e^(−t/100)
<!-- id: specialist-5-4-17 -->

Explanation: dQ/dt = 1 − Q/100 gives Q = 100 + Ae^(−t/100); Q(0) = 20 gives A = −80.

**A1619.** A. the solution is perfectly mixed at all times
<!-- id: specialist-5-4-18 -->

Explanation: Q/V is the uniform concentration, which requires instantaneous perfect mixing.

**A1620.** dQ/dt = 2 − 8Q/400 = 2 − Q/50. Solving with Q(0) = 0 gives Q = 100(1 − e^(−t/50)). Q(50) = 100(1 − e^(−1)) ≈ 63.2 kg.
<!-- id: specialist-5-4-19 -->

Explanation: Marks for the DE, the separation/solution, and the evaluation.

**A1621.** V = 100 − 2t, so dQ/dt = −5Q/(100 − 2t). Separating: log_{e} Q = (5/2)log_{e}(100 − 2t) + c. With Q(0) = 10, Q = 10((100 − 2t)/100)^(5/2).
<!-- id: specialist-5-4-20 -->

Explanation: Check: d/dt log_{e} Q = (5/2)(−2)/(100 − 2t) = −5/(100 − 2t).

**A1622.** 1 − e^(−t/50) = 0.75 gives e^(−t/50) = 0.25, so t = 50 log_{e}(4) = 100 log_{e}(2) ≈ 69.3 minutes.
<!-- id: specialist-5-4-21 -->

Explanation: Exact answer 50 log_{e}(4) or 100 log_{e}(2).

**A1623.** dA/dt = 10 − 0.25A. Solving gives A = 40(1 − e^(−0.25t)). As t → ∞, A → 40 mg.
<!-- id: specialist-5-4-22 -->

Explanation: Steady state can be found directly by setting dA/dt = 0.

**A1624.** The solution is perfectly (instantaneously) mixed, so the concentration is uniform at Q/V. The flow rates and inflow concentration are constant, and salt is neither created nor destroyed in the tank.
<!-- id: specialist-5-4-23 -->

Explanation: Any two valid assumptions earn full marks.

**A1625.** T = 20 + 160e^(−kt). 80 = 160e^(−10k) gives k = log_{e}(2)/10 ≈ 0.0693. For 30°C: e^(−kt) = 1/16, so t = 4 × 10 = 40 minutes.
<!-- id: specialist-5-4-24 -->

Explanation: The temperature difference halves every 10 minutes; 160 → 10 is four halvings.

**A1626.** Equilibrium is A = 500 000, so A = 500 000 + (400 000 − 500 000)e^(0.04t) = 500 000 − 100 000e^(0.04t). A = 0 when e^(0.04t) = 5, so t = 25 log_{e}(5) ≈ 40.2 years.
<!-- id: specialist-5-4-25 -->

Explanation: Because A(0) is below equilibrium, the balance decreases and eventually reaches zero.

**A1627.** \(Q = 20 - 10e^{-t/20}\)
<!-- id: specialist-5-4-c1 -->

Explanation: \(\frac{dQ}{dt} = 0.2 \times 5 - \frac{Q}{100} \times 5 = 1 - \frac{Q}{20}\). Solving with \(Q(0) = 10\) gives \(Q = 20 - 10e^{-t/20}\). The volume stays 100 L because inflow equals outflow.

### Kinematics & dynamics

#### Variable acceleration and v dv/dx

**A1628.** A. 6 m/s²
<!-- id: specialist-6-1-1 -->

Explanation: a = v dv/dx = (2x + 1)(2); at x = 1 this is 3 × 2 = 6 m/s².

**A1629.** B. dv/dx
<!-- id: specialist-6-1-2 -->

Explanation: Acceleration equals dv/dt = d²x/dt² = v dv/dx = d/dx(½v²); dv/dx alone is missing the factor v.

**A1630.** C. 6 m/s
<!-- id: specialist-6-1-3 -->

Explanation: v = 3t² − 4t + 2, so v(2) = 12 − 8 + 2 = 6 m/s.

**A1631.** D. 6 m/s
<!-- id: specialist-6-1-4 -->

Explanation: ½v² = −2x² + c with v = 0 at x = 3 gives c = 18, so v² = 36 − 4x² and v² = 36 at x = 0, speed 6 m/s.

**A1632.** A. v = e^(2t)
<!-- id: specialist-6-1-5 -->

Explanation: dv/dt = 2v gives ∫dv/v = ∫2 dt, so log_{e}(v) = 2t (using v(0) = 1) and v = e^(2t).

**A1633.** B. v = 4e^(−x)
<!-- id: specialist-6-1-6 -->

Explanation: v dv/dx = −v² gives dv/dx = −v, so v = 4e^(−x). The expression 4/(1 + 4x) is the form of v in terms of t, with x in place of t.

**A1634.** C. a = −x
<!-- id: specialist-6-1-7 -->

Explanation: a = d/dx(½v²) = d/dx((9 − x²)/2) = −x.

**A1635.** D. 39 m
<!-- id: specialist-6-1-8 -->

Explanation: x = t³ − 6t². It turns around at t = 4 where x = −32, then reaches x(5) = −25, so the distance is 32 + 7 = 39 m.

**A1636.** A. 16 m/s²
<!-- id: specialist-6-1-9 -->

Explanation: a = d²x/dt² = −16 sin(2t), so its maximum magnitude is 16 m/s².

**A1637.** B. 40 m
<!-- id: specialist-6-1-10 -->

Explanation: 72 km/h = 20 m/s and v² = u² + 2as gives 0 = 400 − 10s, so s = 40 m. Not converting units gives 518.4.

**A1638.** C. 11.025 m
<!-- id: specialist-6-1-11 -->

Explanation: At the top v = 0: 0 = 14.7² − 2(9.8)s gives s = 216.09/19.6 = 11.025 m.

**A1639.** D. 2√2 m/s
<!-- id: specialist-6-1-12 -->

Explanation: ½v² = x²/2 + x, so v² = x² + 2x = 8 at x = 2, giving v = 2√2 m/s.

**A1640.** A. 6 s
<!-- id: specialist-6-1-13 -->

Explanation: dt/dx = x + 2, so t = x²/2 + 2x. At x = 2, t = 2 + 4 = 6 s.

**A1641.** B. 10 log_{e}(2) ≈ 6.93 s
<!-- id: specialist-6-1-14 -->

Explanation: dv/dt = −0.1v gives v = 20e^(−0.1t). Setting v = 10 gives t = 10 log_{e}(2) ≈ 6.93 s.

**A1642.** C. 100 m
<!-- id: specialist-6-1-15 -->

Explanation: v dv/dx = −0.1v gives dv/dx = −0.1, so v = 20 − 0.1x. Setting v = 10 gives x = 100 m.

**A1643.** D. 2 m/s
<!-- id: specialist-6-1-16 -->

Explanation: It moves from x = 0 to x = −4 at t = 2 and back to x = 0 at t = 4, a distance of 8 m in 4 s, so the average speed is 2 m/s. (The average velocity is 0.)

**A1644.** A. 60 m
<!-- id: specialist-6-1-17 -->

Explanation: The peak speed is 12 m/s. The distance is the area of the velocity–time triangle, ½ × 10 × 12 = 60 m.

**A1645.** B. 2 m
<!-- id: specialist-6-1-18 -->

Explanation: v = sin(t) and x = 1 − cos(t), so x(π) = 1 − (−1) = 2 m.

**A1646.** a = v dv/dx = e^(−x) × (−e^(−x)) = −e^(−2x) m/s².
<!-- id: specialist-6-1-19 -->

Explanation: Use a = v dv/dx whenever v is given as a function of x.

**A1647.** ½v² = x³ + c, and v = 2 at x = 0 gives c = 2, so v² = 2x³ + 4. At x = 2, v² = 20 and v = 2√5 ≈ 4.47 m/s.
<!-- id: specialist-6-1-20 -->

Explanation: Integrate v dv/dx = 3x² with respect to x. Take the positive root because the particle moves in the positive direction.

**A1648.** 44.1 = ½(9.8)t² gives t² = 9, so t = 3 s. Then v = 9.8 × 3 = 29.4 m/s.
<!-- id: specialist-6-1-21 -->

Explanation: Use the constant acceleration formulas s = ut + ½at² and v = u + at with u = 0.

**A1649.** v = 6e^(−2t), so x = ∫v dt = 3(1 − e^(−2t)). As t → ∞, x → 3 m.
<!-- id: specialist-6-1-22 -->

Explanation: Solve dv/dt = −2v first, then integrate with x(0) = 0.

**A1650.** x = 4t − t³/3. It changes direction at t = 2, where x = 16/3. Then x(3) = 3. Distance = 16/3 + (16/3 − 3) = 23/3 ≈ 7.67 m.
<!-- id: specialist-6-1-23 -->

Explanation: Check for a change of direction (v = 0) before computing distance. Integrating v from 0 to 3 gives only the displacement, 3 m.

**A1651.** v² = u² + 2as: 900 = 100 + 800a, so a = 1 m/s². t = (30 − 10)/1 = 20 s.
<!-- id: specialist-6-1-24 -->

Explanation: Choose the constant acceleration formula that does not involve the unknown you are not given.

**A1652.** v = 3t² − 6t and a = 6t − 6. a = 0 at t = 1 s, where v = 3 − 6 = −3 m/s (speed 3 m/s in the negative direction).
<!-- id: specialist-6-1-25 -->

Explanation: Differentiate twice to get a, then substitute the time back into v.

**A1653.** D. 20 m
<!-- id: specialist-6-1-26 -->

Explanation: The line crosses the \(t\)-axis at \(t = 4\). The areas are \(\frac{1}{2} \times 4 \times 8 = 16\) and \(\frac{1}{2} \times 2 \times 4 = 4\), and distance adds them. Subtracting gives the displacement, 12 m.

**A1654.** B. acceleration and displacement
<!-- id: specialist-6-1-27 -->

Explanation: \(a = \frac{dv}{dt}\) is the gradient and \(\int v\,dt\) is the displacement. Distance travelled needs the unsigned area.

**A1655.** \(T = 32.5\) s
<!-- id: specialist-6-1-28 -->

Explanation: 1 mark for the area \(75 + 15T + 37.5 = 600\), 1 mark for solving. The two sloping parts are triangles, so halve them.

**A1656.** \(v^2 = 36 - 4x^2\); greatest distance 3 m
<!-- id: specialist-6-1-c1 -->

Explanation: \(v\frac{dv}{dx} = -4x\) gives \(\frac{v^2}{2} = -2x^2 + c\), and \(v = 6\) at \(x = 0\) gives \(v^2 = 36 - 4x^2\). The particle stops when \(v = 0\): \(x = \pm 3\).

#### Newton's laws and connected particles

**A1657.** A. 3000 N
<!-- id: specialist-6-2-1 -->

Explanation: F = ma = 1200 × 2.5 = 3000 N.

**A1658.** B. 770 N
<!-- id: specialist-6-2-2 -->

Explanation: R − 70g = 70(1.2), so R = 70(9.8 + 1.2) = 770 N.

**A1659.** C. 468 N
<!-- id: specialist-6-2-3 -->

Explanation: 60g − R = 60(2), so R = 60(9.8 − 2) = 468 N.

**A1660.** D. The gravitational force of the book on the Earth
<!-- id: specialist-6-2-4 -->

Explanation: The weight is the Earth's gravitational pull on the book. Its third-law pair is the book's gravitational pull on the Earth. The normal force is a different type of force.

**A1661.** A. 2.45 m/s²
<!-- id: specialist-6-2-5 -->

Explanation: a = (5 − 3)g/(5 + 3) = 2(9.8)/8 = 2.45 m/s².

**A1662.** B. 36.75 N
<!-- id: specialist-6-2-6 -->

Explanation: For the 3 kg mass, T − 3g = 3(2.45), so T = 3(12.25) = 36.75 N. This lies between the two weights, as expected.

**A1663.** C. 1.96 m/s²
<!-- id: specialist-6-2-7 -->

Explanation: Only the hanging weight drives the system: a = 1g/(4 + 1) = 9.8/5 = 1.96 m/s².

**A1664.** D. 7.84 N
<!-- id: specialist-6-2-8 -->

Explanation: For the block, T = 4a = 4 × 1.96 = 7.84 N. This is less than the hanging weight of 9.8 N because the hanging mass accelerates downward.

**A1665.** A. 1000 N
<!-- id: specialist-6-2-9 -->

Explanation: a = 5000/2500 = 2 m/s². The tow bar accelerates the trailer, so T = 500 × 2 = 1000 N.

**A1666.** B. 5 m/s²
<!-- id: specialist-6-2-10 -->

Explanation: |F| = √(36 + 64) = 10 N, so a = 10/2 = 5 m/s².

**A1667.** C. 12 m/s
<!-- id: specialist-6-2-11 -->

Explanation: a = F/m = 6t, so v = 3t² and v(2) = 12 m/s.

**A1668.** D. 9375 N
<!-- id: specialist-6-2-12 -->

Explanation: a = v²/(2s) = 625/100 = 6.25 m/s², so F = 1500 × 6.25 = 9375 N.

**A1669.** A. A body remains at rest or moves with constant velocity unless acted on by a non-zero resultant force
<!-- id: specialist-6-2-13 -->

Explanation: The first law (inertia) says the velocity changes only when the net force is non-zero. Third-law pairs act on different bodies.

**A1670.** B. 49 m/s
<!-- id: specialist-6-2-14 -->

Explanation: Terminal velocity occurs when 0.4v = 2g = 19.6, so v = 49 m/s.

**A1671.** C. 6.26 m/s
<!-- id: specialist-6-2-15 -->

Explanation: 0.5v² = 19.6 gives v² = 39.2, so v ≈ 6.26 m/s.

**A1672.** D. dv/dt = 9.8 − 0.2v
<!-- id: specialist-6-2-16 -->

Explanation: 2 dv/dt = 2g − 0.4v. Dividing by the mass gives dv/dt = 9.8 − 0.2v. The resistance opposes the downward motion.

**A1673.** A. 16 N
<!-- id: specialist-6-2-17 -->

Explanation: W = mg = 10 × 1.6 = 16 N. The mass is still 10 kg, but the weight depends on the local g.

**A1674.** B. 6 N
<!-- id: specialist-6-2-18 -->

Explanation: a = 15/5 = 3 m/s². The contact force alone accelerates the 2 kg block, so it is 2 × 3 = 6 N.

**A1675.** Terminal velocity: 40v = 800, so v = 20 m/s. At v = 10: a = (800 − 400)/400 = 1 m/s².
<!-- id: specialist-6-2-19 -->

Explanation: Resultant force = thrust − resistance, and acceleration = resultant/mass.

**A1676.** a = (6 − 2)g/8 = 4.9 m/s², so v = 4.9 × 1.5 = 7.35 m/s.
<!-- id: specialist-6-2-20 -->

Explanation: Find the acceleration of the connected system, then use v = u + at.

**A1677.** 9000 − 800(9.8) = 800a gives 1160 = 800a, so a = 1.45 m/s² upward.
<!-- id: specialist-6-2-21 -->

Explanation: Draw a force diagram with T up and mg down, and take up as positive.

**A1678.** 2 dv/dt = 4 − 2v, so dv/dt = 2 − v. Solving gives v = 2(1 − e^(−t)), and v → 2 m/s.
<!-- id: specialist-6-2-22 -->

Explanation: Separate variables: ∫dv/(2 − v) = ∫dt, then use v(0) = 0.

**A1679.** R = 2i + 6j N, so a = i + 3j m/s². |a| = √10 ≈ 3.16 m/s².
<!-- id: specialist-6-2-23 -->

Explanation: Add the forces as vectors first, then divide by the mass.

**A1680.** a = 27/9 = 3 m/s². D − 600 = 1200 × 3, so D = 4200 N.
<!-- id: specialist-6-2-24 -->

Explanation: The resultant force (driving − resistance) equals ma.

**A1681.** For the person, mg − R = ma. In free fall a = g, so R = m(g − g) = 0. With no normal reaction from the floor, they feel weightless, even though their weight mg is unchanged.
<!-- id: specialist-6-2-25 -->

Explanation: The key point: apparent weight is the normal reaction R, which becomes zero.

**A1682.** \(a = 1.96\) m/s²; \(T = 23.52\) N
<!-- id: specialist-6-2-c1 -->

Explanation: For the system, \((3 - 2)g = (3 + 2)a\), so \(a = \frac{g}{5} = 1.96\). For the 2 kg mass, \(T - 2g = 2a\), so \(T = 2(9.8 + 1.96) = 23.52\) N.

#### Friction, inclined planes and equilibrium

**A1683.** A. 4.9 m/s²
<!-- id: specialist-6-3-1 -->

Explanation: Along the plane a = g sin 30° = 9.8 × 0.5 = 4.9 m/s². This does not depend on the mass.

**A1684.** B. 42.44 N
<!-- id: specialist-6-3-2 -->

Explanation: R = mg cos 30° = 49 × (√3/2) ≈ 42.44 N.

**A1685.** C. tan θ
<!-- id: specialist-6-3-3 -->

Explanation: Limiting equilibrium gives mg sin θ = μ mg cos θ, so μ = tan θ.

**A1686.** D. 2.06 m/s²
<!-- id: specialist-6-3-4 -->

Explanation: Maximum friction = 0.3 × 98 = 29.4 N < 50 N, so the box moves with a = (50 − 29.4)/10 = 2.06 m/s².

**A1687.** A. 20 N
<!-- id: specialist-6-3-5 -->

Explanation: The maximum friction is 29.4 N, which exceeds 20 N. The box stays at rest and friction exactly balances the applied force: 20 N.

**A1688.** B. 3.20 m/s²
<!-- id: specialist-6-3-6 -->

Explanation: a = g(sin 30° − 0.2 cos 30°) = 9.8(0.5 − 0.1732) ≈ 3.20 m/s². Friction acts up the plane, against the motion.

**A1689.** C. 58.8 N
<!-- id: specialist-6-3-7 -->

Explanation: Vertically, 2T sin 30° = 6g = 58.8, so T = 58.8 N.

**A1690.** D. 13 N
<!-- id: specialist-6-3-8 -->

Explanation: The third force must balance the resultant of the other two: √(5² + 12²) = 13 N.

**A1691.** A. (3i + 2j) N
<!-- id: specialist-6-3-9 -->

Explanation: F₁ + F₂ = −3i − 2j, so F₃ = −(F₁ + F₂) = 3i + 2j.

**A1692.** B. 26.81 N
<!-- id: specialist-6-3-10 -->

Explanation: At constant velocity the net force is zero, so F = mg sin 20° = 78.4 × 0.3420 ≈ 26.81 N.

**A1693.** C. 24.67 N
<!-- id: specialist-6-3-11 -->

Explanation: Resolving along the plane: P cos 40° = mg sin 40°, so P = mg tan 40° = 29.4 × 0.8391 ≈ 24.67 N.

**A1694.** D. 0.408
<!-- id: specialist-6-3-12 -->

Explanation: a = 36/(2 × 4.5) = 4 m/s². Friction gives μg = 4, so μ = 4/9.8 ≈ 0.408.

**A1695.** A. It acts to oppose the tendency of motion and has magnitude up to μR
<!-- id: specialist-6-3-13 -->

Explanation: Static friction adjusts to whatever is needed, up to the limiting value μR, and acts against the direction the block would otherwise move.

**A1696.** B. 1.41 m/s²
<!-- id: specialist-6-3-14 -->

Explanation: R = 196 − 100 sin 30° = 146 N, so friction = 58.4 N. a = (100 cos 30° − 58.4)/20 = (86.60 − 58.4)/20 ≈ 1.41 m/s².

**A1697.** C. It stays at rest, because tan 35° ≈ 0.70 < 0.8
<!-- id: specialist-6-3-15 -->

Explanation: Sliding needs mg sin θ > μ mg cos θ, that is tan θ > μ. Here tan 35° ≈ 0.700 < 0.8, so friction can hold it.

**A1698.** D. 16.76 N
<!-- id: specialist-6-3-16 -->

Explanation: The block is not on the point of slipping (tan 20° ≈ 0.364 < 0.5), so friction balances the component along the plane: F = 49 sin 20° ≈ 16.76 N.

**A1699.** A. it is at rest but on the point of moving, with friction equal to μR
<!-- id: specialist-6-3-17 -->

Explanation: In limiting equilibrium the body is still at rest, but friction has reached its maximum value μR.

**A1700.** B. 84.87 N
<!-- id: specialist-6-3-18 -->

Explanation: Horizontally, T₁ cos 30° = T₂ cos 60°, so T₂ = √3 T₁. Vertically, T₁ sin 30° + T₂ sin 60° = 2T₁ = 98, so T₁ = 49 and T₂ = 49√3 ≈ 84.87 N.

**A1701.** Deceleration = g(sin 30° + 0.25 cos 30°) = 9.8(0.5 + 0.2165) ≈ 7.022 m/s². s = 64/(2 × 7.022) ≈ 4.56 m.
<!-- id: specialist-6-3-19 -->

Explanation: On the way up, friction and the weight component both act down the plane.

**A1702.** With friction acting up the plane at its limit: P = 98(sin 30° − 0.3 cos 30°) = 98(0.5 − 0.2598) ≈ 23.54 N.
<!-- id: specialist-6-3-20 -->

Explanation: At the minimum force the block is about to slide down, so friction is limiting and acts up the plane.

**A1703.** Perpendicular to the plane, R = mg cos θ. Along the plane at the limit, mg sin θ = μR = μ mg cos θ. Dividing by mg cos θ gives tan θ = μ.
<!-- id: specialist-6-3-21 -->

Explanation: You need both resolutions and the limiting condition F = μR.

**A1704.** 2T cos 45° = 12g = 117.6, so T = 117.6/√2 ≈ 83.15 N.
<!-- id: specialist-6-3-22 -->

Explanation: By symmetry the tensions are equal. Resolve vertically, measuring the angles from the vertical.

**A1705.** At constant speed the push equals friction: 0.12 × 15 × 9.8 = 17.64 N.
<!-- id: specialist-6-3-23 -->

Explanation: Constant velocity means a resultant force of zero.

**A1706.** a = (3g − 0.25 × 2g)/5 = (29.4 − 4.9)/5 = 4.9 m/s². T = 3(9.8 − 4.9) = 14.7 N.
<!-- id: specialist-6-3-24 -->

Explanation: Write an equation for each body, or treat the system as one body for the acceleration.

**A1707.** The resultant of the first two is 10 N on a bearing of about 036.9°T. The third force is 10 N in the opposite direction, on a bearing of about 216.9°T (south-west).
<!-- id: specialist-6-3-25 -->

Explanation: The equilibrant is equal in size and opposite in direction to the resultant. tan⁻¹(6/8) ≈ 36.87°.

**A1708.** D. \(\frac{1}{\sqrt{3}}\)
<!-- id: specialist-6-3-c1 -->

Explanation: At limiting equilibrium \(mg\sin 30^\circ = \mu mg\cos 30^\circ\), so \(\mu = \tan 30^\circ = \frac{1}{\sqrt{3}}\).

#### Momentum and impulse

**A1709.** A. 5.6 kg m/s
<!-- id: specialist-6-4-1 -->

Explanation: p = mv = 0.16 × 35 = 5.6 kg m/s.

**A1710.** B. 6.4 N s
<!-- id: specialist-6-4-2 -->

Explanation: Taking the rebound direction as positive, Δp = 0.4(6 − (−10)) = 6.4 N s. Subtracting the speeds instead gives 1.6.

**A1711.** C. 3 m/s
<!-- id: specialist-6-4-3 -->

Explanation: Impulse = 20 × 0.3 = 6 N s = mv, so v = 6/2 = 3 m/s.

**A1712.** D. 2 m/s
<!-- id: specialist-6-4-4 -->

Explanation: Momentum is conserved: 2 × 3 = 3v, so v = 2 m/s.

**A1713.** A. 6 m/s
<!-- id: specialist-6-4-5 -->

Explanation: The total momentum stays zero: 1 × 12 = 2v, so v = 6 m/s in the opposite direction.

**A1714.** B. 1 m/s
<!-- id: specialist-6-4-6 -->

Explanation: 0 = 0.01 × 400 − 4V, so V = 4/4 = 1 m/s.

**A1715.** C. 16 N s
<!-- id: specialist-6-4-7 -->

Explanation: I = ∫₀² 6t² dt = [2t³]₀² = 16 N s.

**A1716.** D. N s
<!-- id: specialist-6-4-8 -->

Explanation: 1 N s = 1 kg m s⁻² × s = 1 kg m s⁻¹. Impulse and momentum share this unit.

**A1717.** A. 10 kg m/s
<!-- id: specialist-6-4-9 -->

Explanation: p = 6i − 8j, so |p| = √(36 + 64) = 10 kg m/s.

**A1718.** B. 0.8 m/s in the original direction of the 4 kg body
<!-- id: specialist-6-4-10 -->

Explanation: 4(5) + 6(−2) = 10v, so v = 8/10 = 0.8 m/s. It is positive, so the bodies move in the 4 kg body's original direction.

**A1719.** C. 840 N
<!-- id: specialist-6-4-11 -->

Explanation: Δp = 60 × 7 = 420 N s, so F = 420/0.5 = 840 N.

**A1720.** D. increase the stopping time, reducing the average force for the same change in momentum
<!-- id: specialist-6-4-12 -->

Explanation: The impulse FΔt = Δp is fixed by the speed. A larger Δt means a smaller average force F.

**A1721.** A. 3.92 kg m/s
<!-- id: specialist-6-4-13 -->

Explanation: v = 9.8 × 2 = 19.6 m/s, so p = 0.2 × 19.6 = 3.92 kg m/s.

**A1722.** B. the resultant external force on the system is zero
<!-- id: specialist-6-4-14 -->

Explanation: Internal forces cancel in pairs by Newton's third law, so only a non-zero net external force can change the total momentum.

**A1723.** C. 5 m/s
<!-- id: specialist-6-4-15 -->

Explanation: The new momentum is 8i + 6j, so v = 4i + 3j and the speed is √(16 + 9) = 5 m/s.

**A1724.** D. 1 m/s west
<!-- id: specialist-6-4-16 -->

Explanation: Taking east as positive: 10 − 15 = −5 kg m/s, so v = −1 m/s, which is 1 m/s west.

**A1725.** A. 5 kg m/s
<!-- id: specialist-6-4-17 -->

Explanation: v = 3t² − 2 = 10 m/s at t = 2, so p = 0.5 × 10 = 5 kg m/s.

**A1726.** B. 2 m/s in the original direction of the 1 kg particle
<!-- id: specialist-6-4-18 -->

Explanation: 1(3) = 1(−1) + 2v gives 2v = 4, so v = 2 m/s forward.

**A1727.** 1500 × 20 = 2500v, so v = 12 m/s.
<!-- id: specialist-6-4-19 -->

Explanation: Conservation of momentum, with the combined mass after the collision.

**A1728.** Δp = 0.058(40 − (−30)) = 4.06 N s. F = 4.06/0.005 = 812 N.
<!-- id: specialist-6-4-20 -->

Explanation: Take care with the signs: the change in velocity is 70 m/s, not 10 m/s.

**A1729.** I = ∫₀³(4 + 2t) dt = 12 + 9 = 21 N s, so v = 21/2 = 10.5 m/s.
<!-- id: specialist-6-4-21 -->

Explanation: For a variable force, impulse is the integral of force with respect to time.

**A1730.** 0 = 2 × 5 − 80V, so V = 10/80 = 0.125 m/s in the opposite direction.
<!-- id: specialist-6-4-22 -->

Explanation: The initial momentum is zero, so the final momenta are equal and opposite.

**A1731.** I = 3[(5i − 3j) − (2i + j)] = 3(3i − 4j) = (9i − 12j) N s, with magnitude 15 N s.
<!-- id: specialist-6-4-23 -->

Explanation: Impulse is a vector: I = m(v − u).

**A1732.** Impact speed = √(2 × 9.8 × 5) ≈ 9.899 m/s. Rebound speed = √(2 × 9.8 × 1.8) ≈ 5.940 m/s. I = 0.5(9.899 + 5.940) ≈ 7.92 N s upward.
<!-- id: specialist-6-4-24 -->

Explanation: Use v² = u² + 2as for each stage. The velocities have opposite directions, so the speeds add.

**A1733.** Impulse is the integral of force with respect to time, I = ∫F dt (Ft for a constant force). It equals the change in momentum: I = Δp = mv − mu.
<!-- id: specialist-6-4-25 -->

Explanation: Mention both the definition and the impulse–momentum theorem. The unit is N s.

**A1734.** A. 7 N s
<!-- id: specialist-6-4-c1 -->

Explanation: Taking the rebound direction as positive, the change in momentum is \(0.5(6 - (-8)) = 7\) N s. The direction reverses, so the speeds add.

### Vectors, lines & planes

#### Vector algebra and scalar product

**A1735.** A. 7
<!-- id: specialist-7-1-1 -->

Explanation: |a| = √(2² + (−3)² + 6²) = √49 = 7.

**A1736.** B. (1/5)(3i + 4k)
<!-- id: specialist-7-1-2 -->

Explanation: |3i + 4k| = √(9 + 16) = 5, so the unit vector is (1/5)(3i + 4k).

**A1737.** C. −1
<!-- id: specialist-7-1-3 -->

Explanation: a·b = (1)(3) + (2)(−1) + (−1)(2) = 3 − 2 − 2 = −1.

**A1738.** D. π/3
<!-- id: specialist-7-1-4 -->

Explanation: cos θ = (i + j)·(j + k)/(√2 × √2) = 1/2, so θ = π/3.

**A1739.** A. 4/5
<!-- id: specialist-7-1-5 -->

Explanation: Perpendicular means the dot product is zero: 2m + 3m − 4 = 0, so m = 4/5.

**A1740.** B. −2/5
<!-- id: specialist-7-1-6 -->

Explanation: a·b̂ = (6 + 0 − 8)/5 = −2/5.

**A1741.** C. 3i + 3j
<!-- id: specialist-7-1-7 -->

Explanation: (a·b/|b|²)b = (6/2)(i + j) = 3i + 3j.

**A1742.** D. i − j
<!-- id: specialist-7-1-8 -->

Explanation: a minus the parallel resolute: (4i + 2j) − (3i + 3j) = i − j, which has zero dot product with b.

**A1743.** A. 5
<!-- id: specialist-7-1-9 -->

Explanation: 2(i + j + k) + (2i − j + 3k) = 4i + j + 5k, so p = 5 makes the third vector a linear combination of the first two.

**A1744.** B. 2/3
<!-- id: specialist-7-1-10 -->

Explanation: |a| = 3, so the direction cosine with the x-axis is 2/3.

**A1745.** C. 6
<!-- id: specialist-7-1-11 -->

Explanation: AB = 2i + 3j + k and AC = 6i + 9j + (p − 3)k must be parallel, so AC = 3AB and p − 3 = 3, giving p = 6.

**A1746.** D. (a + 2b)/3
<!-- id: specialist-7-1-12 -->

Explanation: OP = a + (2/3)(b − a) = (a + 2b)/3.

**A1747.** A. α = −2, β = −4/3
<!-- id: specialist-7-1-13 -->

Explanation: The j-components give a scale factor of 4/(−6) = −2/3, so α = 3 × (−2/3) = −2 and β = 2 × (−2/3) = −4/3.

**A1748.** B. √37
<!-- id: specialist-7-1-14 -->

Explanation: |a + b|² = |a|² + 2a·b + |b|² = 9 + 12 + 16 = 37, so |a + b| = √37.

**A1749.** C. perpendicular
<!-- id: specialist-7-1-15 -->

Explanation: (a + b)·(a − b) = |a|² − |b|² = 0, so the vectors are perpendicular.

**A1750.** D. 54.7°
<!-- id: specialist-7-1-16 -->

Explanation: cos θ = 1/√3, so θ = cos⁻¹(1/√3) ≈ 54.7°.

**A1751.** A. 5
<!-- id: specialist-7-1-17 -->

Explanation: AB = OB − OA = 3i + 4j, so |AB| = √(9 + 16) = 5.

**A1752.** B. cos⁻¹(4/9)
<!-- id: specialist-7-1-18 -->

Explanation: a·b = 2 − 2 + 4 = 4 and |a||b| = 3 × 3 = 9, so cos θ = 4/9.

**A1753.** BA = i + j and BC = i − j + 2k. BA·BC = 1 − 1 + 0 = 0, so BA ⊥ BC and the angle at B is 90°.
<!-- id: specialist-7-1-19 -->

Explanation: Find the two vectors from B, then show their dot product is zero.

**A1754.** a·b = 3 − 2 + 4 = 5 and |b|² = 9, so the vector resolute is (5/9)(i + 2j + 2k).
<!-- id: specialist-7-1-20 -->

Explanation: Use (a·b/|b|²)b; a common error is dividing by |b| instead of |b|².

**A1755.** m² + 4 + 4 = 18, so m² = 10 and m = ±√10.
<!-- id: specialist-7-1-21 -->

Explanation: Square both sides; remember both signs.

**A1756.** a·b = 2 − 1 + 2 = 3, |a| = |b| = √6, so cos θ = 3/6 = 1/2 and θ = 60° (π/3).
<!-- id: specialist-7-1-22 -->

Explanation: Award marks for the dot product, the magnitudes and the final angle.

**A1757.** Let two adjacent sides be a and b with |a| = |b|. The diagonals are a + b and b − a. (a + b)·(b − a) = |b|² − |a|² = 0, so the diagonals are perpendicular.
<!-- id: specialist-7-1-23 -->

Explanation: The key step is using |a| = |b| so that the dot product is zero.

**A1758.** Try c = xa + yb. The k-components give −x + 2y = 0, so x = 2y; the i-components give 2y + 3y = 5, so y = 1 and x = 2. Check the j-components: 4 − 1 = 3. ✓ So c = 2a + b and the vectors are linearly dependent.
<!-- id: specialist-7-1-24 -->

Explanation: Solve using two components, then check that the third one also works.

**A1759.** OP = (2a + 3b)/5 = (2 + 18, −4 + 9, 8 − 3)/5 = (4, 1, 1).
<!-- id: specialist-7-1-25 -->

Explanation: Check: AP = 3i + 3j − 3k and PB = 2i + 2j − 2k, which are in the ratio 3 : 2.

**A1760.** A. \(-\frac{2}{3}\)
<!-- id: specialist-7-1-c1 -->

Explanation: Dot product \(= 2 - 3m - 4 = 0\), so \(m = -\frac{2}{3}\).

#### Cross product and applications

**A1761.** C. k
<!-- id: specialist-7-2-1 -->

Explanation: Using the right-hand rule for the standard unit vectors, i × j = k.

**A1762.** D. −7k
<!-- id: specialist-7-2-2 -->

Explanation: The k-component is (1)(−1) − (2)(3) = −7 and the other components are zero.

**A1763.** A. −i + 5j + 3k
<!-- id: specialist-7-2-3 -->

Explanation: a × b = ((−1)(−1) − (2)(1))i − ((1)(−1) − (2)(2))j + ((1)(1) − (−1)(2))k = −i + 5j + 3k.

**A1764.** B. √35
<!-- id: specialist-7-2-4 -->

Explanation: Area = |a × b| = |−i + 5j + 3k| = √(1 + 25 + 9) = √35.

**A1765.** C. √26/2
<!-- id: specialist-7-2-5 -->

Explanation: AB × AC = (i + j − k) × (−i + 2j + 2k) = 4i − j + 3k, with magnitude √26, so the area is √26/2.

**A1766.** D. a × b = −(b × a)
<!-- id: specialist-7-2-6 -->

Explanation: The cross product is anticommutative. It is not associative, and its magnitude involves sin θ, not cos θ.

**A1767.** A. 10
<!-- id: specialist-7-2-7 -->

Explanation: |a × b| = |a||b|sin θ = 4 × 5 × 1/2 = 10.

**A1768.** B. a is parallel to b
<!-- id: specialist-7-2-8 -->

Explanation: |a × b| = |a||b|sin θ = 0 means sin θ = 0, so θ = 0 or π and the vectors are parallel.

**A1769.** C. 0
<!-- id: specialist-7-2-9 -->

Explanation: a × b is perpendicular to a, so their dot product is zero.

**A1770.** D. (1/√3)(i − j + k)
<!-- id: specialist-7-2-10 -->

Explanation: (i + j) × (j + k) = i − j + k, which has magnitude √3. Dividing by √3 gives a unit vector.

**A1771.** A. 6i + 3j + 2k
<!-- id: specialist-7-2-11 -->

Explanation: AB × AC = (−i + 2j) × (−i + 3k) = 6i + 3j + 2k, which is perpendicular to both AB and AC.

**A1772.** B. −i
<!-- id: specialist-7-2-12 -->

Explanation: j × k = i, so k × j = −i by anticommutativity.

**A1773.** C. the zero vector
<!-- id: specialist-7-2-13 -->

Explanation: Parallel vectors have a cross product of 0, since sin 0 = 0.

**A1774.** D. −3i + j + 6k
<!-- id: specialist-7-2-14 -->

Explanation: a × b = (0·0 − 1·3)i − (2·0 − 1·1)j + (2·3 − 0·1)k = −3i + j + 6k.

**A1775.** A. π/4
<!-- id: specialist-7-2-15 -->

Explanation: |a||b|sin θ = |a||b|cos θ gives tan θ = 1, so θ = π/4.

**A1776.** B. −2(a × b)
<!-- id: specialist-7-2-16 -->

Explanation: Expanding gives a × a − a × b + b × a − b × b = −a × b − a × b = −2(a × b).

**A1777.** C. 3
<!-- id: specialist-7-2-17 -->

Explanation: AB × AC = 2i × 3j = 6k, so the area is (1/2)(6) = 3.

**A1778.** D. 3√3
<!-- id: specialist-7-2-18 -->

Explanation: |a × b|² + (a·b)² = |a|²|b|², so |a × b|² = 36 − 9 = 27 and |a × b| = 3√3.

**A1779.** (3i − j + 2k) × (i + 2j − k) = (1 − 4)i − (−3 − 2)j + (6 + 1)k = −3i + 5j + 7k. Check: dot product with the first vector is −9 − 5 + 14 = 0, and with the second it is −3 + 10 − 7 = 0.
<!-- id: specialist-7-2-19 -->

Explanation: Expand the determinant carefully; the j-component takes a negative sign.

**A1780.** PQ = i + 2j + 2k and PR = −2i + 2j + k. PQ × PR = −2i − 5j + 6k, with magnitude √65. Area = √65/2 square units.
<!-- id: specialist-7-2-20 -->

Explanation: Area of a triangle = (1/2)|PQ × PR|.

**A1781.** a × b = −6i + 6j − 3k, with magnitude 9. The unit vectors are ±(1/3)(−2i + 2j − k).
<!-- id: specialist-7-2-21 -->

Explanation: Both directions are valid, so include ±.

**A1782.** a × b is perpendicular to a, so a·(a × b) = 2 − 5 + 3c = 0, giving c = 1.
<!-- id: specialist-7-2-22 -->

Explanation: Use the fact that a cross product is perpendicular to each of its factors.

**A1783.** a × b = i − j − k, so |a × b| = √3 and |a||b| = 2. sin θ = √3/2. Since a·b = 1 > 0, θ is acute, so θ = 60°.
<!-- id: specialist-7-2-23 -->

Explanation: sin θ alone allows 60° or 120°; the sign of a·b settles which one.

**A1784.** AB × AD = (2i + j) × (i + 3k) = 3i − 6j − k, with magnitude √(9 + 36 + 1) = √46. Area = √46 square units.
<!-- id: specialist-7-2-24 -->

Explanation: The area of a parallelogram is |AB × AD|; do not halve it.

**A1785.** a × b = a × c gives a × (b − c) = 0, so b − c only has to be parallel to a (or zero). For example, i × j = k and i × (i + j) = k, but j ≠ i + j.
<!-- id: specialist-7-2-25 -->

Explanation: Any counterexample where b − c is a multiple of a is acceptable.

**A1786.** 3.5 square units
<!-- id: specialist-7-2-c1 -->

Explanation: \(\overrightarrow{AB} = (-1, 2, 0)\), \(\overrightarrow{AC} = (-1, 0, 3)\), and \(\overrightarrow{AB} \times \overrightarrow{AC} = (6, 3, 2)\), with magnitude 7. Area \(= \frac{1}{2} \times 7 = 3.5\).

#### Vector equations of lines and planes

**A1787.** A. r = i − 2j + 3k + t(2i + j − k), t ∈ R
<!-- id: specialist-7-3-1 -->

Explanation: The form is r = (position vector of a point) + t(direction vector).

**A1788.** B. x = 2 + 2t, y = 3t, z = 1 − 2t
<!-- id: specialist-7-3-2 -->

Explanation: The direction is AB = 2i + 3j − 2k, starting from A(2, 0, 1).

**A1789.** C. (5, 1, 0)
<!-- id: specialist-7-3-3 -->

Explanation: t = 2 gives (1 + 4, −1 + 2, 2 − 2) = (5, 1, 0).

**A1790.** D. 2x − y + 4z = 12
<!-- id: specialist-7-3-4 -->

Explanation: 2x − y + 4z = 2(1) − 2 + 4(3) = 12.

**A1791.** A. 3i − 2j + k
<!-- id: specialist-7-3-5 -->

Explanation: The coefficients of x, y and z give a normal vector: 3i − 2j + k.

**A1792.** B. (4, 3, −1)
<!-- id: specialist-7-3-6 -->

Explanation: Substituting gives (1 + t) + 2t + (2 − t) = 9, so 2t = 6 and t = 3, which gives (4, 3, −1).

**A1793.** C. 2x + y − 2z = 0
<!-- id: specialist-7-3-7 -->

Explanation: Parallel planes share a normal vector. Passing through the origin makes the constant 0.

**A1794.** D. r = 3j + s(−i + 2j − 3k)
<!-- id: specialist-7-3-8 -->

Explanation: −i + 2j − 3k = −(1/2)(2i − 4j + 6k), so the directions are parallel.

**A1795.** A. −1/2
<!-- id: specialist-7-3-9 -->

Explanation: (1)(3) + (2)(−1) + (p)(2) = 1 + 2p = 0, so p = −1/2.

**A1796.** B. 6x + 3y + 2z = 6
<!-- id: specialist-7-3-10 -->

Explanation: The normal is AB × AC = 6i + 3j + 2k, and substituting A gives 6.

**A1797.** C. 3
<!-- id: specialist-7-3-11 -->

Explanation: Distance = |9|/|2i − j + 2k| = 9/3 = 3.

**A1798.** D. 2i − j + 4k
<!-- id: specialist-7-3-12 -->

Explanation: The direction vector is given by the coefficients of t.

**A1799.** A. (x − 2)/1 = (y + 1)/4 = (z − 3)/(−2)
<!-- id: specialist-7-3-13 -->

Explanation: Each coordinate minus its point value, divided by the matching direction component, equals t.

**A1800.** B. The line is parallel to the plane and does not meet it
<!-- id: specialist-7-3-14 -->

Explanation: (i + 2j − k)·(3i − j + k) = 3 − 2 − 1 = 0, so the line is parallel to the plane. The point (0, 0, 5) gives 5 ≠ 1, so the line is not in the plane.

**A1801.** C. (2, 1, 2)
<!-- id: specialist-7-3-15 -->

Explanation: Solving 1 + s = t and 2 − s = −1 + t gives s = 1 and t = 2. The z-components check: 2 = 4 − 2. So the point is (2, 1, 2).

**A1802.** D. are neither parallel nor intersecting
<!-- id: specialist-7-3-16 -->

Explanation: Skew lines are not parallel and never meet, so they cannot lie in a common plane.

**A1803.** A. 2
<!-- id: specialist-7-3-17 -->

Explanation: d = (2i + j − k)·(i + j + k) = 2 + 1 − 1 = 2.

**A1804.** B. 3
<!-- id: specialist-7-3-18 -->

Explanation: 3k − 2 + 4 = 11, so 3k = 9 and k = 3.

**A1805.** AB = −2i + 5j − 2k, so r = 3i − j + 2k + t(−2i + 5j − 2k), t ∈ R.
<!-- id: specialist-7-3-19 -->

Explanation: Any point on the line and any non-zero multiple of AB are acceptable.

**A1806.** PQ = i − j + 2k and PR = −i + j + k. PQ × PR = −3i − 3j, so (1, 1, 0) is a normal. Substituting P gives x + y = 2.
<!-- id: specialist-7-3-20 -->

Explanation: Check: Q gives 2 + 0 = 2 and R gives 0 + 2 = 2.

**A1807.** 2(2 + t) + (−1 + 2t) + (3 − t) = 6 + 3t = 12, so t = 2 and the point is (4, 3, 1).
<!-- id: specialist-7-3-21 -->

Explanation: Check: 8 + 3 + 1 = 12.

**A1808.** The directions i + j and i + k are not parallel. Equating components: 1 + s = t, s = 1 and 0 = 2 + t. This gives s = 1 and t = −2, but then 1 + 1 = 2 ≠ −2, so the system is inconsistent. The lines do not meet and are not parallel, so they are skew.
<!-- id: specialist-7-3-22 -->

Explanation: You must show both 'not parallel' and 'do not intersect'.

**A1809.** cos θ = (2 − 2 + 4)/(3 × 3) = 4/9, so θ ≈ 63.6°.
<!-- id: specialist-7-3-23 -->

Explanation: If the dot product were negative, take its absolute value to get the acute angle.

**A1810.** Distance = |3 + 2 − 4 − 5|/√(1 + 4 + 4) = 4/3 units.
<!-- id: specialist-7-3-24 -->

Explanation: This is the scalar resolute of a vector from a point in the plane to P, in the direction of the normal.

**A1811.** The normals must be perpendicular: (a, 2, −1)·(1, −1, 3) = a − 2 − 3 = 0, so a = 5.
<!-- id: specialist-7-3-25 -->

Explanation: Perpendicular planes have perpendicular normal vectors.

**A1812.** \(2x - y + z = 3\); distance \(\frac{\sqrt{6}}{2}\)
<!-- id: specialist-7-3-c1 -->

Explanation: \(2(x - 1) - (y - 2) + (z - 3) = 0\) gives \(2x - y + z = 3\). Distance from the origin \(= \frac{|3|}{\sqrt{4 + 1 + 1}} = \frac{3}{\sqrt{6}} = \frac{\sqrt{6}}{2}\).

#### Vector calculus and particle motion

**A1813.** C. 4i + 3j
<!-- id: specialist-7-4-1 -->

Explanation: ṙ(t) = 2t i + 3j, so ṙ(2) = 4i + 3j.

**A1814.** D. 5
<!-- id: specialist-7-4-2 -->

Explanation: |4i + 3j| = √(16 + 9) = 5.

**A1815.** A. −12 sin(2t) i − 12 cos(2t) j
<!-- id: specialist-7-4-3 -->

Explanation: Each differentiation multiplies by 2 and swaps sin and cos, so r̈ = −4r = −12 sin(2t) i − 12 cos(2t) j.

**A1816.** B. x²/4 + y²/9 = 1
<!-- id: specialist-7-4-4 -->

Explanation: cos t = x/2 and sin t = y/3, and cos²t + sin²t = 1.

**A1817.** C. y = (x + 1)²
<!-- id: specialist-7-4-5 -->

Explanation: t = x + 1, so y = (x + 1)².

**A1818.** D. r(t) = (2t + 1) i + (3t² − 1) j
<!-- id: specialist-7-4-6 -->

Explanation: Integrating gives 2t i + 3t² j + c, and r(0) = i − j gives c = i − j.

**A1819.** A. 1.5 s
<!-- id: specialist-7-4-7 -->

Explanation: v(t) = 20i + (15 − 10t)j. The vertical component is zero when t = 1.5.

**A1820.** B. 60 m
<!-- id: specialist-7-4-8 -->

Explanation: y = 15t − 5t² = 0 gives t = 3 s, so x = 20 × 3 = 60 m.

**A1821.** C. 1
<!-- id: specialist-7-4-9 -->

Explanation: v = (3t² − 3) i + (2t − 2) j. Both components are zero only at t = 1.

**A1822.** D. 10
<!-- id: specialist-7-4-10 -->

Explanation: ṙ = −10 sin(2t) i + 10 cos(2t) j, which has magnitude 10.

**A1823.** A. 0
<!-- id: specialist-7-4-11 -->

Explanation: r·ṙ = −16 cos t sin t + 16 sin t cos t = 0, because velocity is perpendicular to the radius in circular motion.

**A1824.** B. √17
<!-- id: specialist-7-4-12 -->

Explanation: r(1) = 2i + 3j − 2k, so the distance is √(4 + 9 + 4) = √17.

**A1825.** C. They collide at t = 2 at 5i + 5j
<!-- id: specialist-7-4-13 -->

Explanation: 2t + 1 = t + 3 gives t = 2, and t + 3 = 3t − 1 also gives t = 2. Both particles are then at 5i + 5j.

**A1826.** D. 2e^(2t) i + (1/t) j
<!-- id: specialist-7-4-14 -->

Explanation: Differentiate each component: d/dt e^(2t) = 2e^(2t) and d/dt log_{e}(t) = 1/t.

**A1827.** A. 12i + 4j
<!-- id: specialist-7-4-15 -->

Explanation: v(t) = 3t² i + 2t j (because v(0) = 0), so v(2) = 12i + 4j.

**A1828.** B. 60°
<!-- id: specialist-7-4-16 -->

Explanation: v(1) = 2i + 2√3 j, so tan θ = √3 and θ = 60°.

**A1829.** C. 10
<!-- id: specialist-7-4-17 -->

Explanation: The speed is constant at |3i + 4j| = 5, so the distance is 5 × 2 = 10.

**A1830.** D. x² − y² = 1
<!-- id: specialist-7-4-18 -->

Explanation: sec²t − tan²t = 1, so x² − y² = 1 (the right-hand branch).

**A1831.** v(t) = 2i + 2t j, so v(3) = 2i + 6j and the speed is √(4 + 36) = 2√10.
<!-- id: specialist-7-4-19 -->

Explanation: Speed is the magnitude of the velocity.

**A1832.** ṙ = −3 sin t i + 3 cos t j + 4k, so the speed is √(9 + 16) = 5, which is constant. Distance = 5 × 2π = 10π units.
<!-- id: specialist-7-4-20 -->

Explanation: When the speed is constant, distance = speed × time.

**A1833.** v_{y} = 19.6 − 9.8t = 0 at t = 2 s. y = 19.6t − 4.9t², so y(2) = 39.2 − 19.6 = 19.6 m.
<!-- id: specialist-7-4-21 -->

Explanation: First find when the vertical velocity is zero, then substitute into y(t).

**A1834.** v(t) = −2 sin(2t) i + 2 cos(2t) j (the constant is 0). r(t) = cos(2t) i + sin(2t) j (the constant is 0). The path is the unit circle x² + y² = 1.
<!-- id: specialist-7-4-22 -->

Explanation: Apply each initial condition after each integration.

**A1835.** t = x + 2, so y = (x + 2)² − 4(x + 2) = x² − 4, for x ≥ −2.
<!-- id: specialist-7-4-23 -->

Explanation: The domain comes from t ≥ 0, which gives x ≥ −2.

**A1836.** v = (2t − 6) i + 4j and a = 2i. v·a = 4t − 12 = 0, so t = 3.
<!-- id: specialist-7-4-24 -->

Explanation: At t = 3 the speed is at its minimum.

**A1837.** The i-components are equal when t = 3, but the j-components are equal when t = 1. There is no common time, so the ships do not collide. At t = 2, A is at (2, 4) and B is at (4, 3), so the distance is √(4 + 1) = √5 km.
<!-- id: specialist-7-4-25 -->

Explanation: Paths crossing is not a collision: both components must be equal at the same time.

**A1838.** B. 4
<!-- id: specialist-7-4-c1 -->

Explanation: \(\ddot{\mathbf{r}} = -4\cos(2t)\,\mathbf{i} - 4\sin(2t)\,\mathbf{j} = -4\mathbf{r}\), with magnitude 4. (Its speed is 2.)

#### Linear dependence and vector proofs

**A1839.** A. \(k\mathbf{a} + l\mathbf{b} + m\mathbf{c} = \mathbf{0}\) for some real \(k, l, m\) that are not all zero
<!-- id: specialist-7-5-1 -->

Explanation: At least one coefficient must be non-zero. The second option is the definition of linear independence.

**A1840.** C. are parallel to a common plane
<!-- id: specialist-7-5-2 -->

Explanation: One can be written as a combination of the others, so all three lie in directions parallel to one plane. They need not be parallel to each other.

**A1841.** B. \(\mathbf{i} + \mathbf{j}\), \(\mathbf{j} + \mathbf{k}\), \(\mathbf{i} + \mathbf{k}\)
<!-- id: specialist-7-5-3 -->

Explanation: The determinant of the first set is 2, not 0. In the others: \((\mathbf{i} + \mathbf{j}) - (\mathbf{j} + \mathbf{k}) = \mathbf{i} - \mathbf{k}\); the second vector is twice the first; and the third is a combination of \(\mathbf{i}\) and \(\mathbf{j}\).

**A1842.** A. 1
<!-- id: specialist-7-5-4 -->

Explanation: Solve \(p + 2q = 4\) and \(2p + q = 5\): \(p = 2\), \(q = 1\). Then \(m = p - q = 1\).

**A1843.** B. always linearly dependent
<!-- id: specialist-7-5-5 -->

Explanation: At most three vectors in three dimensions can be linearly independent, so a fourth can always be written using the others or the set is already dependent.

**A1844.** B. \(\mathbf{c} - \mathbf{a}\)
<!-- id: specialist-7-5-6 -->

Explanation: \(\overrightarrow{AC} = \overrightarrow{AO} + \overrightarrow{OC} = -\mathbf{a} + \mathbf{c}\). The other diagonal, \(\overrightarrow{OB}\), is \(\mathbf{a} + \mathbf{c}\).

**A1845.** A. \((\mathbf{p} - \mathbf{a})\cdot(\mathbf{p} + \mathbf{a}) = |\mathbf{p}|^2 - |\mathbf{a}|^2 = 0\)
<!-- id: specialist-7-5-7 -->

Explanation: \(\overrightarrow{OB} = -\mathbf{a}\), so \(\overrightarrow{AP} = \mathbf{p} - \mathbf{a}\) and \(\overrightarrow{BP} = \mathbf{p} + \mathbf{a}\). Both \(|\mathbf{p}|\) and \(|\mathbf{a}|\) equal the radius, so the dot product is 0.

**A1846.** B. \(\frac{1}{2}(\mathbf{c} - \mathbf{b})\)
<!-- id: specialist-7-5-8 -->

Explanation: \(\overrightarrow{MN} = -\frac{1}{2}\mathbf{b} + \frac{1}{2}\mathbf{c} = \frac{1}{2}\overrightarrow{BC}\), so \(MN\) is parallel to \(BC\) and half as long.

**A1847.** B. \(\mathbf{a}\cdot\mathbf{b} = 0\)
<!-- id: specialist-7-5-9 -->

Explanation: Expanding gives \(2\mathbf{a}\cdot\mathbf{b} = -2\mathbf{a}\cdot\mathbf{b}\), so \(\mathbf{a}\cdot\mathbf{b} = 0\) and adjacent sides are perpendicular. \(|\mathbf{a}| = |\mathbf{b}|\) would make it a rhombus.

**A1848.** B. \(\frac{1}{3}(\mathbf{a} + \mathbf{b} + \mathbf{c})\)
<!-- id: specialist-7-5-10 -->

Explanation: The point two-thirds of the way along the median from \(A\) is \(\mathbf{a} + \frac{2}{3}\left(\frac{\mathbf{b} + \mathbf{c}}{2} - \mathbf{a}\right) = \frac{1}{3}(\mathbf{a} + \mathbf{b} + \mathbf{c})\). The result is the same from \(B\) and \(C\).

**A1849.** \(\mathbf{c} = -3\mathbf{a} + 2\mathbf{b}\)
<!-- id: specialist-7-5-11 -->

Explanation: 1 mark for \(p + 2q = 1\) and \(-p + q = 5\), 1 mark for \(p = -3\), \(q = 2\), 1 mark for checking the \(\mathbf{k}\) component: \(2(-3) + 2 = -4\). Without the third check the proof is incomplete.

**A1850.** \(m = 3\), \(n = 2\)
<!-- id: specialist-7-5-12 -->

Explanation: 1 mark for equating coefficients, 1 mark for both values. Equating coefficients is only allowed because \(\mathbf{a}\) and \(\mathbf{b}\) are linearly independent.

**A1851.** Let \(O\) be the centre, \(AB\) a diameter and \(P\) a point on the circle, with \(\overrightarrow{OA} = \mathbf{a}\), \(\overrightarrow{OB} = -\mathbf{a}\) and \(\overrightarrow{OP} = \mathbf{p}\). Then \(\overrightarrow{AP}\cdot\overrightarrow{BP} = (\mathbf{p} - \mathbf{a})\cdot(\mathbf{p} + \mathbf{a}) = |\mathbf{p}|^2 - |\mathbf{a}|^2 = 0\), since both are radii. So \(AP\) is perpendicular to \(BP\).
<!-- id: specialist-7-5-13 -->

Explanation: 1 mark for setting up the vectors with \(\overrightarrow{OB} = -\mathbf{a}\), 1 mark for the dot product expanded, 1 mark for using equal radii and stating the conclusion.

**A1852.** Let the vertices have position vectors \(\mathbf{a}, \mathbf{b}, \mathbf{c}, \mathbf{d}\), and let \(P, Q, R, S\) be the midpoints of \(AB, BC, CD, DA\). Then \(\overrightarrow{PQ} = \frac{1}{2}(\mathbf{b} + \mathbf{c}) - \frac{1}{2}(\mathbf{a} + \mathbf{b}) = \frac{1}{2}(\mathbf{c} - \mathbf{a})\) and \(\overrightarrow{SR} = \frac{1}{2}(\mathbf{c} + \mathbf{d}) - \frac{1}{2}(\mathbf{a} + \mathbf{d}) = \frac{1}{2}(\mathbf{c} - \mathbf{a})\). So \(\overrightarrow{PQ} = \overrightarrow{SR}\), and \(PQRS\) is a parallelogram.
<!-- id: specialist-7-5-14 -->

Explanation: 1 mark for the midpoints, 1 mark for both vectors, 1 mark for the conclusion: one pair of opposite sides is equal and parallel. Name the vectors in matching directions, \(\overrightarrow{PQ}\) and \(\overrightarrow{SR}\).

**A1853.** \(p = -1\)
<!-- id: specialist-7-5-15 -->

Explanation: 1 mark for a determinant or a system of equations, 1 mark for \(1 + p^3 = 0\), 1 mark for the only real solution. The determinant expands to \(1(1 - 0) - p(0 - p^2) = 1 + p^3\).

**A1854.** \(\overrightarrow{OX} = \dfrac{1}{4}\mathbf{a} + \dfrac{1}{2}\mathbf{b}\)
<!-- id: specialist-7-5-c1 -->

Explanation: 1 mark for \(\overrightarrow{OX} = (1 - s)\mathbf{a} + \frac{2s}{3}\mathbf{b}\) along \(AN\), 1 mark for \(\overrightarrow{OX} = \frac{t}{2}\mathbf{a} + (1 - t)\mathbf{b}\) along \(BM\), 1 mark for equating coefficients because \(\mathbf{a}\) and \(\mathbf{b}\) are linearly independent, 1 mark for \(s = \frac{3}{4}\), \(t = \frac{1}{2}\).

### Probability & statistical inference

#### Linear combinations of random variables

**A1855.** A. 13
<!-- id: specialist-8-1-1 -->

Explanation: E(aX + b) = aE(X) + b = 3(5) − 2 = 13.

**A1856.** B. 36
<!-- id: specialist-8-1-2 -->

Explanation: Var(aX + b) = a²Var(X) = 9 × 4 = 36; adding a constant does not change the variance.

**A1857.** C. 6
<!-- id: specialist-8-1-3 -->

Explanation: sd(aX + b) = |a| × sd(X) = 2 × 3 = 6. Standard deviation can never be negative.

**A1858.** D. 5
<!-- id: specialist-8-1-4 -->

Explanation: Var(X − Y) = Var(X) + Var(Y) = 25 for independent variables, so sd = 5.

**A1859.** A. 8
<!-- id: specialist-8-1-5 -->

Explanation: E(2X − 3Y) = 2E(X) − 3E(Y) = 20 − 12 = 8. Linearity of expectation holds whether or not X and Y are independent.

**A1860.** B. 37
<!-- id: specialist-8-1-6 -->

Explanation: Var(4X − Y) = 16Var(X) + Var(Y) = 32 + 5 = 37.

**A1861.** C. 2√5
<!-- id: specialist-8-1-7 -->

Explanation: Variances add: Var(sum) = 5 × 4 = 20, so sd = √20 = 2√5 ≈ 4.47.

**A1862.** D. Var(X₁ + X₂) = 2σ² and Var(2X₁) = 4σ²
<!-- id: specialist-8-1-8 -->

Explanation: Adding two independent copies adds variances (2σ²), whereas scaling one variable by 2 multiplies the variance by 2² = 4.

**A1863.** A. 10√6 g (≈ 24.5 g)
<!-- id: specialist-8-1-9 -->

Explanation: Var(total) = 6 × 10² = 600, so sd = √600 = 10√6 ≈ 24.5 g. The 60 g option wrongly treats the total as 6X.

**A1864.** B. N(700, 5²)
<!-- id: specialist-8-1-10 -->

Explanation: Means add (700) and variances add (16 + 9 = 25), so the sd is 5. A sum of independent normals is normal.

**A1865.** C. 0.8413
<!-- id: specialist-8-1-11 -->

Explanation: X − Y ~ N(5, 25), so Pr(X − Y > 0) = Pr(Z > −1) = 0.8413.

**A1866.** D. Normal, mean 2μ_X − 3μ_Y, variance 4σ_X² + 9σ_Y²
<!-- id: specialist-8-1-12 -->

Explanation: A linear combination of independent normal variables is normal; the coefficients are squared in the variance and the variances always add.

**A1867.** A. −3
<!-- id: specialist-8-1-13 -->

Explanation: a² × 5 = 45 gives a² = 9, and since a < 0, a = −3.

**A1868.** B. 1265 kg
<!-- id: specialist-8-1-14 -->

Explanation: Var(total) = 40 × 200², so sd = 200√40 ≈ 1264.9 kg. 8000 kg would come from wrongly using 40 × 200.

**A1869.** C. 35/6
<!-- id: specialist-8-1-15 -->

Explanation: Var(X₁ + X₂) = 35/12 + 35/12 = 35/6. The value 35/3 is Var(2X), which is not the same thing.

**A1870.** D. 0.1587
<!-- id: specialist-8-1-16 -->

Explanation: B + W ~ N(35, 5²), so Pr(T > 40) = Pr(Z > 1) ≈ 0.1587.

**A1871.** A. 0.9772
<!-- id: specialist-8-1-17 -->

Explanation: L − J ~ N(0.1, 0.05²) since 0.03² + 0.04² = 0.05². Pr(L − J > 0) = Pr(Z > −2) = 0.9772.

**A1872.** B. Var(X + Y) = Var(X) + Var(Y)
<!-- id: specialist-8-1-18 -->

Explanation: Linearity of expectation always holds, but variances add only when X and Y are independent (or uncorrelated).

**A1873.** E(Y) = 5 − 2(12) = −19 and sd(Y) = |−2| × 3 = 6.
<!-- id: specialist-8-1-19 -->

Explanation: Watch the sign: the mean picks up the negative coefficient, but the standard deviation uses its absolute value.

**A1874.** X + Y ~ N(70, 25), so Pr(X + Y < 75) = Pr(Z < 1) ≈ 0.8413.
<!-- id: specialist-8-1-20 -->

Explanation: Add the means and add the variances (9 + 16 = 25), so the standard deviation is 5.

**A1875.** Var(X − Y) = Var(X) + (−1)²Var(Y) = Var(X) + Var(Y). Subtracting a random quantity still adds its variability, so the spread increases.
<!-- id: specialist-8-1-21 -->

Explanation: A good answer mentions that the coefficient is squared and that variance can never be reduced by combining independent random quantities.

**A1876.** Mean = 8 × 45 + 30 = 390 g. Variance = 8 × 1.5² + 2² = 18 + 4 = 22, so sd = √22 ≈ 4.69 g.
<!-- id: specialist-8-1-22 -->

Explanation: Treat the 8 bars as 8 independent variables (8σ², not 8²σ²).

**A1877.** Let D = A − 2B. E(D) = 60 − 50 = 10 and Var(D) = 64 + 4 × 9 = 100, so D ~ N(10, 10²). Pr(D > 0) = Pr(Z > −1) ≈ 0.8413.
<!-- id: specialist-8-1-23 -->

Explanation: Here 2B is a multiple of one variable, so its variance is 4Var(B), not 2Var(B).

**A1878.** Var(X) = E(X²) − [E(X)]² = 20 − 16 = 4, so Var(3X + 1) = 9 × 4 = 36.
<!-- id: specialist-8-1-24 -->

Explanation: Find Var(X) first, then use Var(aX + b) = a²Var(X).

**A1879.** Total T ~ N(240, 4 × 1.5²) = N(240, 3²). Pr(T < 237) = Pr(Z < −1) ≈ 0.1587.
<!-- id: specialist-8-1-25 -->

Explanation: Variance of the total is 4 × 2.25 = 9, so the sd is 3 s.

**A1880.** \(0.1151\)
<!-- id: specialist-8-1-c1 -->

Explanation: \(\text{E}(2X - Y) = 20 - 6 = 14\) and \(\text{Var}(2X - Y) = 4 \times 4 + 9 = 25\) (variances add, even for a difference). \(\Pr(Z > \frac{6}{5}) \approx 0.1151\).

#### Sample means and the CLT

**A1881.** A. 2
<!-- id: specialist-8-2-1 -->

Explanation: sd(X̄) = σ/√n = 12/√36 = 2.

**A1882.** B. 50
<!-- id: specialist-8-2-2 -->

Explanation: The sample mean is an unbiased estimator: E(X̄) = μ for any sample size.

**A1883.** C. For large n, the distribution of X̄ is approximately normal, whatever the shape of the population
<!-- id: specialist-8-2-3 -->

Explanation: The CLT is about the sampling distribution of X̄, not the population; the approximation improves as n grows.

**A1884.** D. 4
<!-- id: specialist-8-2-4 -->

Explanation: sd(X̄) = σ/√n; to halve it, √n must double, so n must be multiplied by 4.

**A1885.** A. X̄ is exactly normally distributed
<!-- id: specialist-8-2-5 -->

Explanation: If the population is normal, X̄ is exactly normal for any sample size; the CLT is only needed for non-normal populations.

**A1886.** B. 0.1587
<!-- id: specialist-8-2-6 -->

Explanation: sd(X̄) = 4/8 = 0.5, so z = (20.5 − 20)/0.5 = 1 and Pr(Z > 1) ≈ 0.1587. The value 0.4503 wrongly uses σ = 4.

**A1887.** C. 0.0228
<!-- id: specialist-8-2-7 -->

Explanation: z = (19 − 20)/0.5 = −2, and Pr(Z < −2) ≈ 0.0228.

**A1888.** D. 144
<!-- id: specialist-8-2-8 -->

Explanation: 6/√n ≤ 0.5 gives √n ≥ 12, so n ≥ 144.

**A1889.** A. The mean height μ of all Year 12 students in Victoria
<!-- id: specialist-8-2-9 -->

Explanation: A parameter describes the whole population and is usually unknown; statistics are calculated from samples and vary between samples.

**A1890.** B. σ²/n
<!-- id: specialist-8-2-10 -->

Explanation: Var(X̄) = Var(ΣXᵢ)/n² = nσ²/n² = σ²/n.

**A1891.** C. N(170, 2²)
<!-- id: specialist-8-2-11 -->

Explanation: X̄ ~ N(μ, (σ/√n)²) = N(170, (8/4)²) = N(170, 2²).

**A1892.** D. 0.0668
<!-- id: specialist-8-2-12 -->

Explanation: sd(X̄) = 2, z = 3/2 = 1.5, and Pr(Z > 1.5) ≈ 0.0668. The 0.3538 option wrongly uses σ = 8.

**A1893.** A. n = 100
<!-- id: specialist-8-2-13 -->

Explanation: For a strongly skewed population, the CLT approximation needs a large sample; a common rule of thumb is n ≥ 30.

**A1894.** B. Its mean stays at μ and its standard deviation decreases
<!-- id: specialist-8-2-14 -->

Explanation: E(X̄) = μ regardless of n, while sd(X̄) = σ/√n shrinks as n grows.

**A1895.** C. Approximately normal, mean 400, standard deviation ≈ 14.1
<!-- id: specialist-8-2-15 -->

Explanation: The sum has mean nμ = 400 and sd σ√n = 2√50 ≈ 14.1, and is approximately normal by the CLT.

**A1896.** D. 0.0228
<!-- id: specialist-8-2-16 -->

Explanation: By the CLT, X̄ ≈ N(5, 0.5²), so z = 1/0.5 = 2 and Pr(Z > 2) ≈ 0.0228.

**A1897.** A. 1/6
<!-- id: specialist-8-2-17 -->

Explanation: Var(X̄) = (35/12)/105 = 1/36, so sd(X̄) = 1/6.

**A1898.** B. (94.12, 105.88)
<!-- id: specialist-8-2-18 -->

Explanation: sd(X̄) = 15/5 = 3, and 100 ± 1.96 × 3 = 100 ± 5.88.

**A1899.** It is the distribution of the values of X̄ obtained from all possible random samples of the same size n taken from the population.
<!-- id: specialist-8-2-19 -->

Explanation: Key idea: X̄ is a random variable that varies from sample to sample.

**A1900.** sd(X̄) = 9/9 = 1. Pr(70 < X̄ < 73) = Pr(−2 < Z < 1) = 0.8413 − 0.0228 ≈ 0.8186.
<!-- id: specialist-8-2-20 -->

Explanation: Standardise both endpoints using σ/√n, not σ.

**A1901.** The CLT says that for a sufficiently large sample size, the distribution of X̄ is approximately normal with mean μ and standard deviation σ/√n, whatever the population's shape.
<!-- id: specialist-8-2-21 -->

Explanation: Mention 'large n' and that the result is about X̄, not individual observations.

**A1902.** 1.8/√n < 0.2 gives √n > 9, so n > 81. The smallest sample size is n = 82.
<!-- id: specialist-8-2-22 -->

Explanation: Because the inequality is strict, n = 81 gives exactly 0.2, which is not less than 0.2.

**A1903.** sd(X̄) = 6/6 = 1, so Pr(X̄ < 174) = Pr(Z < −1) ≈ 0.1587.
<!-- id: specialist-8-2-23 -->

Explanation: By the CLT (n = 36), X̄ is approximately N(175, 1²).

**A1904.** σ is the population standard deviation; σ/√n is the standard deviation of the sample mean X̄; s is the standard deviation calculated from one sample, used to estimate σ.
<!-- id: specialist-8-2-24 -->

Explanation: A complete answer identifies which describe the population, the sampling distribution and the sample.

**A1905.** σ/√25 = 3, so σ = 3 × 5 = 15.
<!-- id: specialist-8-2-25 -->

Explanation: Rearrange sd(X̄) = σ/√n.

**A1906.** D. roughly bell shaped, centred near 12, with standard deviation about 0.79
<!-- id: specialist-8-2-26 -->

Explanation: The spread of the means is \(\frac{5}{\sqrt{40}} \approx 0.79\). It depends on the sample size, 40, not on the number of samples, 1000 (which gives 0.16).

**A1907.** \(n = 25\)
<!-- id: specialist-8-2-27 -->

Explanation: 1 mark for \(\frac{6}{\sqrt{n}} = 1.2\), 1 mark for \(\sqrt{n} = 5\). The number of samples, 500, doesn't affect the spread of the means.

**A1908.** C. 0.0668
<!-- id: specialist-8-2-c1 -->

Explanation: \(\text{sd}(\bar{X}) = \frac{10}{\sqrt{25}} = 2\), so \(\Pr(Z > 1.5) \approx 0.0668\).

#### Confidence intervals for the mean

**A1909.** A. (50.04, 53.96)
<!-- id: specialist-8-3-1 -->

Explanation: 52 ± 1.96 × 10/√100 = 52 ± 1.96. The other options use σ instead of σ/√n, or 90% and 99% critical values.

**A1910.** B. 2.576
<!-- id: specialist-8-3-2 -->

Explanation: For 99% confidence, 0.5% is in each tail, so Pr(−2.576 < Z < 2.576) ≈ 0.99.

**A1911.** C. If many such intervals were constructed from repeated samples, about 95% of them would contain μ
<!-- id: specialist-8-3-3 -->

Explanation: μ is fixed; the confidence level describes the long-run success rate of the method, not one particular interval.

**A1912.** D. halved
<!-- id: specialist-8-3-4 -->

Explanation: Width is proportional to 1/√n; multiplying n by 4 divides the width by 2.

**A1913.** A. wider
<!-- id: specialist-8-3-5 -->

Explanation: A higher confidence level uses a larger z-value (2.576 rather than 1.96), so the margin of error grows.

**A1914.** B. 26 minutes
<!-- id: specialist-8-3-6 -->

Explanation: The interval is centred at x̄: (24.2 + 27.8)/2 = 26.

**A1915.** C. 5.51
<!-- id: specialist-8-3-7 -->

Explanation: Margin of error 1.8 = 1.96σ/6, so σ = 10.8/1.96 ≈ 5.51.

**A1916.** D. 139
<!-- id: specialist-8-3-8 -->

Explanation: n ≥ (1.96 × 12/2)² = 11.76² ≈ 138.3, so round up to 139.

**A1917.** A. There is evidence, at the 5% level, that μ ≠ 50
<!-- id: specialist-8-3-9 -->

Explanation: 50 lies outside the 95% interval, so it is not a plausible value; this matches rejecting H₀: μ = 50 in a two-tailed test at the 5% level. It is not certain.

**A1918.** B. 1.645
<!-- id: specialist-8-3-10 -->

Explanation: For 90% confidence, 5% is in each tail, and Pr(Z < 1.645) ≈ 0.95.

**A1919.** C. (8.204, 8.596)
<!-- id: specialist-8-3-11 -->

Explanation: Standard error = 1.5/15 = 0.1, so 8.4 ± 1.96 × 0.1 = 8.4 ± 0.196. (8.142, 8.658) is the 99% interval.

**A1920.** D. Increasing the sample size
<!-- id: specialist-8-3-12 -->

Explanation: Margin of error = zσ/√n, so it shrinks as n increases.

**A1921.** A. 19
<!-- id: specialist-8-3-13 -->

Explanation: Expected number = 20 × 0.95 = 19.

**A1922.** B. 3.92
<!-- id: specialist-8-3-14 -->

Explanation: Width = 2 × 1.96 × 8/8 = 3.92. The value 1.96 is the margin of error, which is half the width.

**A1923.** C. x̄ ± 1.96 s/√n
<!-- id: specialist-8-3-15 -->

Explanation: For large samples, s is a good estimate of σ, so it replaces σ in the formula x̄ ± zσ/√n.

**A1924.** D. (39.48, 44.52)
<!-- id: specialist-8-3-16 -->

Explanation: σ/√n = 1.92/1.96 ≈ 0.980, so 99% margin ≈ 2.576 × 0.980 ≈ 2.52 and the interval is 42 ± 2.52.

**A1925.** A. 0.7 minutes
<!-- id: specialist-8-3-17 -->

Explanation: Margin of error is half the width: (4.5 − 3.1)/2 = 0.7.

**A1926.** B. centred at the same value and narrower
<!-- id: specialist-8-3-18 -->

Explanation: Both are centred at x̄; a lower confidence level uses a smaller z-value, so the interval is narrower.

**A1927.** Standard error = 1.1/√50 ≈ 0.1556. Margin = 1.96 × 0.1556 ≈ 0.305. Interval ≈ (6.90, 7.50) hours.
<!-- id: specialist-8-3-19 -->

Explanation: With a large sample, s is used in place of σ.

**A1928.** If the sampling were repeated many times and an interval constructed each time, about 95% of those intervals would contain the true population mean. (12.4, 15.6) is one such interval, giving a plausible range for μ.
<!-- id: specialist-8-3-20 -->

Explanation: Avoid saying there is a 95% chance that μ lies in this particular interval.

**A1929.** n ≥ (2.576 × 4/0.5)² = 20.608² ≈ 424.7, so n = 425.
<!-- id: specialist-8-3-21 -->

Explanation: Always round sample sizes up.

**A1930.** μ is a fixed (unknown) constant and the interval is now fixed, so μ either is or is not in it. The 95% describes the proportion of intervals that would capture μ in repeated sampling.
<!-- id: specialist-8-3-22 -->

Explanation: The randomness is in the interval-making process, not in μ.

**A1931.** x̄ = (12.4 + 15.6)/2 = 14. Margin 1.6 = 1.96σ/10, so σ = 16/1.96 ≈ 8.16.
<!-- id: specialist-8-3-23 -->

Explanation: The margin of error is half the width of the interval.

**A1932.** 500 g is outside the interval, so it is not a plausible value for μ at the 99% level. There is evidence (at the 1% level of significance) that the mean mass is less than 500 g.
<!-- id: specialist-8-3-24 -->

Explanation: Link the confidence interval to the hypothesis test: a value outside a 99% interval would be rejected in a two-tailed test at α = 0.01.

**A1933.** Width depends on the confidence level (z-value), the population standard deviation σ and the sample size n. Increasing n from 100 to 400 multiplies √n by 2, so the width halves.
<!-- id: specialist-8-3-25 -->

Explanation: Width = 2zσ/√n.

**A1934.** A. 20
<!-- id: specialist-8-3-26 -->

Explanation: About 90% of the intervals contain the mean, so about 10% of 200, which is 20, miss it. 180 is the number expected to contain it.

**A1935.** All the intervals have the same width, but their centres differ because each sample has a different mean. About 95 of the 100 contain the population mean. The 99% intervals are wider, and about 99 of the 100 contain it.
<!-- id: specialist-8-3-27 -->

Explanation: 1 mark for the same width and different centres, 1 mark for about 95 containing the mean, 1 mark for wider intervals with more containing it.

**A1936.** 139
<!-- id: specialist-8-3-c1 -->

Explanation: \(1.96 \times \frac{12}{\sqrt{n}} \le 2\) gives \(n \ge \left(\frac{1.96 \times 12}{2}\right)^2 \approx 138.3\), so \(n = 139\). Always round up.

#### Hypothesis testing, p-values and errors

**A1937.** A. H₀: μ = 250, H₁: μ < 250
<!-- id: specialist-8-4-1 -->

Explanation: Hypotheses are about the population parameter μ; H₀ is the claim, and H₁ reflects the direction of the suspicion.

**A1938.** B. H₀ is rejected when H₀ is true
<!-- id: specialist-8-4-2 -->

Explanation: A Type I error is a 'false alarm': concluding there is an effect when there is none.

**A1939.** C. H₀ is not rejected when H₀ is false
<!-- id: specialist-8-4-3 -->

Explanation: A Type II error is a 'missed detection': failing to find an effect that is actually present.

**A1940.** D. the probability, assuming H₀ is true, of obtaining a sample mean at least as extreme as the one observed
<!-- id: specialist-8-4-4 -->

Explanation: The p-value is calculated under the assumption that H₀ is true; it is not the probability of either hypothesis being true.

**A1941.** A. Reject H₀ in favour of H₁
<!-- id: specialist-8-4-5 -->

Explanation: Since 0.03 < 0.05, there is sufficient evidence to reject H₀; however, this is evidence, not proof.

**A1942.** B. α = 0.05
<!-- id: specialist-8-4-6 -->

Explanation: H₀ is rejected when p < α; only 0.05 exceeds 0.03 among the options.

**A1943.** C. 1.5
<!-- id: specialist-8-4-7 -->

Explanation: z = (83 − 80)/(12/√36) = 3/2 = 1.5. The value 0.25 wrongly uses σ instead of σ/√n.

**A1944.** D. 0.0668
<!-- id: specialist-8-4-8 -->

Explanation: p = Pr(Z ≥ 1.5) ≈ 0.0668. 0.1336 would be the two-tailed p-value.

**A1945.** A. 0.0455
<!-- id: specialist-8-4-9 -->

Explanation: p = 2 × Pr(Z ≤ −2) = 2 × 0.0228 ≈ 0.0455.

**A1946.** B. 0.05
<!-- id: specialist-8-4-10 -->

Explanation: The significance level α is the probability of rejecting H₀ when it is true.

**A1947.** C. Pr(Type I error) decreases and Pr(Type II error) increases
<!-- id: specialist-8-4-11 -->

Explanation: Making rejection harder reduces false alarms but makes it more likely a real effect is missed.

**A1948.** D. 1.645
<!-- id: specialist-8-4-12 -->

Explanation: Pr(Z > 1.645) ≈ 0.05, so all 5% is in the upper tail. 1.96 is the two-tailed critical value.

**A1949.** A. 41.645
<!-- id: specialist-8-4-13 -->

Explanation: Critical value = 40 + 1.645 × 6/6 = 41.645.

**A1950.** B. H₁: μ ≠ 0.25
<!-- id: specialist-8-4-14 -->

Explanation: 'Differs from' has no direction, so a two-tailed test is needed, and hypotheses refer to μ.

**A1951.** C. There is insufficient evidence to support H₁
<!-- id: specialist-8-4-15 -->

Explanation: Failing to reject H₀ means the data are consistent with H₀; it does not prove H₀ true.

**A1952.** D. concluding the mean is 250 mL when bottles are actually underfilled
<!-- id: specialist-8-4-16 -->

Explanation: A Type II error is failing to reject a false H₀, so the underfilling goes undetected.

**A1953.** A. 0.0228
<!-- id: specialist-8-4-17 -->

Explanation: z = (496 − 500)/2 = −2, and p = Pr(Z ≤ −2) ≈ 0.0228. 0.3446 wrongly uses σ = 10 as the standard error.

**A1954.** B. Pr(Type II error) decreases
<!-- id: specialist-8-4-18 -->

Explanation: A larger n reduces σ/√n, making a true difference easier to detect, while α is held fixed.

**A1955.** H₀: μ = 65, H₁: μ < 65. z = (64 − 65)/(3/6) = −2, p = Pr(Z ≤ −2) ≈ 0.0228. Since 0.0228 < 0.05, reject H₀: there is evidence the mean temperature is less than 65 °C.
<!-- id: specialist-8-4-19 -->

Explanation: Marks for: hypotheses, the p-value, comparison with α, and a conclusion in context.

**A1956.** z = 3/1.5 = 2, so p = 2Pr(Z ≥ 2) ≈ 0.0455. Reject H₀ at the 5% level (0.0455 < 0.05) but not at the 1% level (0.0455 > 0.01).
<!-- id: specialist-8-4-20 -->

Explanation: Remember to double the tail probability for a two-tailed test.

**A1957.** The p-value is the probability of obtaining a sample statistic at least as extreme as the one observed, assuming the null hypothesis is true.
<!-- id: specialist-8-4-21 -->

Explanation: 'Assuming H₀ is true' is essential to the definition.

**A1958.** Type I: concluding the mean life is less than 30 hours when it actually is 30 hours. Type II: concluding there is no evidence against the claim (mean 30 hours) when the mean life is actually less than 30 hours.
<!-- id: specialist-8-4-22 -->

Explanation: Answers must refer to the context (battery life), not just restate the general definitions.

**A1959.** Standard error = 8/8 = 1. Reject H₀ if x̄ < 60 − 1.645 × 1, i.e. x̄ < 58.355 (approximately 58.36).
<!-- id: specialist-8-4-23 -->

Explanation: For a lower-tailed 5% test, the critical z-value is −1.645.

**A1960.** H₀: μ = μ₀ is rejected in a two-tailed test at the 5% level exactly when μ₀ lies outside the 95% confidence interval (using the same σ and sample).
<!-- id: specialist-8-4-24 -->

Explanation: Values inside the interval are plausible values of μ that would not be rejected.

**A1961.** Critical value: x̄ > 50 + 1.645 × 2 = 53.29. Pr(Type II) = Pr(X̄ < 53.29 | μ = 55) = Pr(Z < (53.29 − 55)/2) = Pr(Z < −0.855) ≈ 0.20.
<!-- id: specialist-8-4-25 -->

Explanation: Find the rejection region under H₀, then calculate the probability of missing it under the true mean.

**A1962.** C. the null hypothesis is not rejected even though it is false
<!-- id: specialist-8-4-c1 -->

Explanation: Type I: rejecting a true \(H_0\). Type II: failing to reject a false \(H_0\).

### Differentiation techniques

#### Derivatives of inverse circular functions

**A1963.** B. \(\dfrac{1}{\sqrt{1 - x^2}}\)
<!-- id: specialist-9-1-1 -->

Explanation: If \(y = \sin^{-1}(x)\) then \(x = \sin(y)\), so \(\frac{dy}{dx} = \frac{1}{\cos(y)} = \frac{1}{\sqrt{1 - x^2}}\). The last option treats \(\sin^{-1}(x)\) as \(\frac{1}{\sin(x)}\).

**A1964.** D. \(\dfrac{5}{1 + 25x^2}\)
<!-- id: specialist-9-1-2 -->

Explanation: By the chain rule, \(5 \times \frac{1}{1 + (5x)^2}\). Square the whole of \(5x\).

**A1965.** C. \(\dfrac{-1}{\sqrt{9 - x^2}}\)
<!-- id: specialist-9-1-3 -->

Explanation: \(\frac{1}{3} \times \frac{-1}{\sqrt{1 - x^2/9}} = \frac{-1}{\sqrt{9 - x^2}}\), because \(3\sqrt{1 - \frac{x^2}{9}} = \sqrt{9 - x^2}\).

**A1966.** B. \(\dfrac{1}{4}\)
<!-- id: specialist-9-1-4 -->

Explanation: \(\frac{dy}{dx} = \frac{1}{1 + x^2} = \frac{1}{1 + 3}\). The value \(\frac{\pi}{3}\) is the \(y\)-coordinate, not the gradient.

**A1967.** C. \(0\)
<!-- id: specialist-9-1-5 -->

Explanation: The two derivatives are opposites, so they add to 0. That agrees with \(\sin^{-1}(x) + \cos^{-1}(x) = \frac{\pi}{2}\), a constant.

**A1968.** D. \(\tan^{-1}(x) + \dfrac{x}{1 + x^2}\)
<!-- id: specialist-9-1-6 -->

Explanation: Use the product rule with \(u = x\) and \(v = \tan^{-1}(x)\).

**A1969.** C. \(\dfrac{1}{2\sqrt{x}\sqrt{1 - x}}\)
<!-- id: specialist-9-1-7 -->

Explanation: Chain rule: \(\frac{1}{\sqrt{1 - (\sqrt{x})^2}} \times \frac{1}{2\sqrt{x}}\), and \((\sqrt{x})^2 = x\).

**A1970.** B. 2
<!-- id: specialist-9-1-8 -->

Explanation: \(\frac{dy}{dx} = \frac{2}{1 + 4x^2}\) is largest when the denominator is smallest, at \(x = 0\), where it equals 2. \(\frac{\pi}{2}\) is the horizontal asymptote.

**A1971.** B. \(0 < x < 1\)
<!-- id: specialist-9-1-9 -->

Explanation: The derivative of \(\sin^{-1}\) needs \(-1 < 2x - 1 < 1\), so \(0 < x < 1\). The end points belong to the domain of \(f\) but the gradient is undefined there.

**A1972.** B. \(\dfrac{2}{\pi}\)
<!-- id: specialist-9-1-10 -->

Explanation: \(\frac{dy}{dx} = \frac{1}{\tan^{-1}(x)} \times \frac{1}{1 + x^2}\). At \(x = 1\) this is \(\frac{4}{\pi} \times \frac{1}{2} = \frac{2}{\pi}\).

**A1973.** \(\dfrac{-2}{x\sqrt{x^2 - 4}}\)
<!-- id: specialist-9-1-11 -->

Explanation: 1 mark for the chain rule, 1 mark for \(\frac{1}{\sqrt{1 - 4/x^2}} \times \frac{-2}{x^2}\), 1 mark for simplifying with \(\sqrt{1 - \frac{4}{x^2}} = \frac{\sqrt{x^2 - 4}}{x}\), which is valid because \(x > 0\).

**A1974.** \(y = \dfrac{\pi}{2} - x\)
<!-- id: specialist-9-1-12 -->

Explanation: 1 mark for the gradient \(\frac{-1}{\sqrt{1 - 0}} = -1\), 1 mark for using the point \(\left(0, \frac{\pi}{2}\right)\). \(\cos^{-1}(0)\) is \(\frac{\pi}{2}\), not 1.

**A1975.** \(\dfrac{1}{1 + x^2} - \dfrac{1}{x^2 + 1} = 0\), so the expression is constant; at \(x = 1\) it is \(\dfrac{\pi}{2}\)
<!-- id: specialist-9-1-13 -->

Explanation: 1 mark for \(\frac{1}{1 + 1/x^2} \times \frac{-1}{x^2} = \frac{-1}{x^2 + 1}\), 1 mark for the sum being 0, 1 mark for substituting a value such as \(x = 1\) to get \(\frac{\pi}{4} + \frac{\pi}{4}\).

**A1976.** \(x = -1\) and \(x = 1\)
<!-- id: specialist-9-1-14 -->

Explanation: 1 mark for \(\frac{1}{1 + x^2} - \frac{1}{2} = 0\), 1 mark for \(1 + x^2 = 2\) and both solutions. Don't drop the negative root.

**A1977.** Let \(y = \sin^{-1}(x)\), so \(x = \sin(y)\) with \(-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}\). Then \(\dfrac{dx}{dy} = \cos(y)\) and \(\dfrac{dy}{dx} = \dfrac{1}{\cos(y)} = \dfrac{1}{\sqrt{1 - \sin^2(y)}} = \dfrac{1}{\sqrt{1 - x^2}}\).
<!-- id: specialist-9-1-15 -->

Explanation: 1 mark for \(\frac{dx}{dy} = \cos(y)\), 1 mark for taking the reciprocal, 1 mark for replacing \(\cos(y)\) and saying why the positive root is used: \(\cos(y) > 0\) for \(-\frac{\pi}{2} < y < \frac{\pi}{2}\).

**A1978.** \(x = 2\), so the viewer should stand 2 m from the wall
<!-- id: specialist-9-1-c1 -->

Explanation: 1 mark for \(\frac{d\theta}{dx} = \frac{-4}{x^2 + 16} + \frac{1}{x^2 + 1}\), 1 mark for setting it to zero, 1 mark for \(4(x^2 + 1) = x^2 + 16\) giving \(x^2 = 4\), 1 mark for \(x = 2\) with a check that the sign changes from positive to negative.

#### Second derivatives and concavity

**A1979.** D. \((x^2 + 4x + 2)e^{x}\)
<!-- id: specialist-9-2-1 -->

Explanation: \(\frac{dy}{dx} = (x^2 + 2x)e^x\). Differentiating again with the product rule gives \((x^2 + 2x + 2x + 2)e^x\). The option \((x^2 + 2x)e^x\) is only the first derivative.

**A1980.** C. \(f''(x) > 0\)
<!-- id: specialist-9-2-2 -->

Explanation: Concave up means the gradient is increasing, so its derivative \(f''(x)\) is positive. \(f'(x) > 0\) only says the function is increasing.

**A1981.** C. \((2, -11)\)
<!-- id: specialist-9-2-3 -->

Explanation: \(\frac{d^2y}{dx^2} = 6x - 12\) changes sign at \(x = 2\), where \(y = 8 - 24 + 5 = -11\). The points at \(x = 0\) and \(x = 4\) are stationary points.

**A1982.** D. \(f''(0) = 0\) but there is no point of inflection
<!-- id: specialist-9-2-4 -->

Explanation: \(f''(x) = 12x^2\) is zero at \(x = 0\) but positive on both sides, so concavity doesn't change. The point is a local minimum.

**A1983.** C. a local maximum
<!-- id: specialist-9-2-5 -->

Explanation: The gradient is zero and the curve is concave down, so the stationary point is a local maximum.

**A1984.** C. \(x = \pm\dfrac{1}{\sqrt{3}}\)
<!-- id: specialist-9-2-6 -->

Explanation: \(\frac{d^2y}{dx^2} = \frac{6x^2 - 2}{(1 + x^2)^3}\), which changes sign where \(x^2 = \frac{1}{3}\). At \(x = 0\) there is a maximum.

**A1985.** B. \(x = 4\) only
<!-- id: specialist-9-2-7 -->

Explanation: The second derivative changes sign at \(x = 4\). It is zero at \(x = 1\) but the squared factor keeps the same sign on both sides.

**A1986.** B. \(0\)
<!-- id: specialist-9-2-8 -->

Explanation: \(\frac{d^2y}{dx^2} = -4\sin(2x) = -4y\), so the sum is 0.

**A1987.** A. \(f'(a) > 0\) and \(f''(a) < 0\)
<!-- id: specialist-9-2-9 -->

Explanation: Increasing means a positive gradient. A decreasing rate means the gradient is falling, so the second derivative is negative.

**A1988.** C. \(y = 2x^3 + x + 2\)
<!-- id: specialist-9-2-10 -->

Explanation: Integrate twice: \(\frac{dy}{dx} = 6x^2 + 1\), then \(y = 2x^3 + x + 2\). Find each constant before integrating again.

**A1989.** C. a local maximum
<!-- id: specialist-9-2-11 -->

Explanation: \(F'(x) = f(x)\), so \(F\) is increasing before \(x = 2\) and decreasing after it.

**A1990.** B. a non-stationary point of inflection
<!-- id: specialist-9-2-12 -->

Explanation: \(F''(x) = f'(x)\) changes sign at \(x = 1\), so \(F\) has a point of inflection. Its gradient there is \(f(1) = 3\), so it isn't stationary.

**A1991.** \((-1, -5)\) and \((1, -5)\)
<!-- id: specialist-9-2-13 -->

Explanation: 1 mark for \(\frac{d^2y}{dx^2} = 12x^2 - 12\), 1 mark for \(x = \pm 1\) with a sign change, 1 mark for both \(y\)-values. Substitute into \(y\), not into a derivative.

**A1992.** \(x > 2\)
<!-- id: specialist-9-2-14 -->

Explanation: 1 mark for \(\frac{dy}{dx} = (1 - x)e^{-x}\), 1 mark for \(\frac{d^2y}{dx^2} = (x - 2)e^{-x}\), 1 mark for the inequality. \(e^{-x}\) is always positive, so only the sign of \(x - 2\) matters.

**A1993.** Local maximum at \((-1, 6)\); local minimum at \((3, -26)\)
<!-- id: specialist-9-2-15 -->

Explanation: 1 mark for \(3x^2 - 6x - 9 = 0\) giving \(x = -1, 3\); 1 mark for \(\frac{d^2y}{dx^2} = 6x - 6\), which is \(-12\) and \(12\); 1 mark for both natures and points. A negative second derivative means a maximum.

**A1994.** \(a = -3\), \(b = 6\)
<!-- id: specialist-9-2-16 -->

Explanation: 1 mark for \(6x + 2a = 0\) at \(x = 1\), 1 mark for \(a = -3\), 1 mark for using the point: \(1 - 3 + b = 4\). You need both conditions: the second derivative and the point.

**A1995.** The second derivative can be zero without changing sign, as for \(f(x) = x^4\) at \(x = 0\). You must also check that \(f''(x)\) changes sign at \(x = a\).
<!-- id: specialist-9-2-17 -->

Explanation: 1 mark for the reason or a counter-example, 1 mark for the sign change, which means the concavity changes.

**A1996.** \(y = -e^{-1/2}x + 2e^{-1/2}\), or \(y = \dfrac{2 - x}{\sqrt{e}}\)
<!-- id: specialist-9-2-c1 -->

Explanation: 1 mark for \(\frac{dy}{dx} = -xe^{-x^2/2}\), 1 mark for \(\frac{d^2y}{dx^2} = (x^2 - 1)e^{-x^2/2}\), 1 mark for the point \(\left(1, e^{-1/2}\right)\), 1 mark for the line with gradient \(-e^{-1/2}\).

#### Implicit differentiation and related rates

**A1997.** B. \(-\dfrac{x}{y}\)
<!-- id: specialist-9-3-1 -->

Explanation: Differentiate both sides: \(2x + 2y\frac{dy}{dx} = 0\), so \(\frac{dy}{dx} = -\frac{x}{y}\).

**A1998.** D. \(3y^2\dfrac{dy}{dx}\)
<!-- id: specialist-9-3-2 -->

Explanation: \(y\) depends on \(x\), so the chain rule gives \(3y^2 \times \frac{dy}{dx}\).

**A1999.** C. \(y + x\dfrac{dy}{dx}\)
<!-- id: specialist-9-3-3 -->

Explanation: Use the product rule: \(1 \times y + x \times \frac{dy}{dx}\).

**A2000.** A. \(-\dfrac{4}{5}\)
<!-- id: specialist-9-3-4 -->

Explanation: \(2x + y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = 0\). At \((1, 2)\): \(4 + 5\frac{dy}{dx} = 0\). Missing the product rule on \(xy\) gives \(-\frac{1}{2}\).

**A2001.** B. 3
<!-- id: specialist-9-3-5 -->

Explanation: \(2y\frac{dy}{dx} = 3x^2\), so \(\frac{dy}{dx} = \frac{48}{16} = 3\).

**A2002.** B. \(40\pi\) m²/min
<!-- id: specialist-9-3-6 -->

Explanation: \(\frac{dA}{dt} = \frac{dA}{dr} \times \frac{dr}{dt} = 2\pi r \times 2 = 40\pi\).

**A2003.** C. \(\dfrac{1}{\pi}\) cm/s
<!-- id: specialist-9-3-7 -->

Explanation: \(V = \frac{4}{3}\pi r^3\) gives \(\frac{dV}{dr} = 4\pi r^2 = 100\pi\), so \(\frac{dr}{dt} = \frac{100}{100\pi}\). Dividing by the volume instead of \(\frac{dV}{dr}\) gives \(\frac{3}{5\pi}\).

**A2004.** C. 4.8 cm³/s
<!-- id: specialist-9-3-8 -->

Explanation: \(\frac{dV}{dt} = 3x^2\frac{dx}{dt} = 48 \times 0.1 = 4.8\).

**A2005.** B. \(y = 2x\)
<!-- id: specialist-9-3-9 -->

Explanation: \(\frac{dy}{dx} = \frac{y - 2x}{2y - x}\) is zero when \(y = 2x\). \(x = 2y\) makes the tangent vertical.

**A2006.** A. \(\sec(y)\)
<!-- id: specialist-9-3-10 -->

Explanation: \(\cos(y)\frac{dy}{dx} = 1\), so \(\frac{dy}{dx} = \frac{1}{\cos(y)}\).

**A2007.** \(\dfrac{dy}{dx} = \dfrac{2y - x^2}{y^2 - 2x}\)
<!-- id: specialist-9-3-11 -->

Explanation: 1 mark for \(3x^2 + 3y^2\frac{dy}{dx}\), 1 mark for \(6y + 6x\frac{dy}{dx}\) by the product rule, 1 mark for collecting the \(\frac{dy}{dx}\) terms and solving.

**A2008.** \(y = -\dfrac{1}{6}x + \dfrac{13}{6}\), or \(x + 6y = 13\)
<!-- id: specialist-9-3-12 -->

Explanation: 1 mark for \(2x + 6y\frac{dy}{dx} = 0\), 1 mark for the gradient \(-\frac{1}{6}\), 1 mark for the line through \((1, 2)\).

**A2009.** 0.225 m/s
<!-- id: specialist-9-3-13 -->

Explanation: 1 mark for \(x^2 + y^2 = 25\) with \(y = 4\), 1 mark for \(2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0\), 1 mark for \(\frac{dy}{dt} = -\frac{3 \times 0.3}{4} = -0.225\), so the top moves down at 0.225 m/s. Differentiate before you substitute.

**A2010.** \(\dfrac{1}{\pi}\) cm/s, about 0.32 cm/s
<!-- id: specialist-9-3-14 -->

Explanation: 1 mark for \(r = \frac{h}{2}\) by similar triangles, 1 mark for \(V = \frac{\pi h^3}{12}\), 1 mark for \(\frac{dV}{dh} = \frac{\pi h^2}{4} = 9\pi\), 1 mark for \(\frac{dh}{dt} = \frac{9}{9\pi}\). Write \(V\) in terms of \(h\) only before differentiating.

**A2011.** \(0\)
<!-- id: specialist-9-3-15 -->

Explanation: 1 mark for \(e^{xy}\left(y + x\frac{dy}{dx}\right)\), 1 mark for \(1 + \frac{dy}{dx}\), 1 mark for substituting: \(1(1 + 0) = 1 + \frac{dy}{dx}\). The derivative of \(xy\) needs the product rule inside the chain rule.

**A2012.** Horizontal at \((2, 4)\) and \((-2, -4)\); vertical at \((4, 2)\) and \((-4, -2)\)
<!-- id: specialist-9-3-c1 -->

Explanation: 1 mark for \(\frac{dy}{dx} = \frac{y - 2x}{2y - x}\), 1 mark for using \(y = 2x\) (horizontal) and \(x = 2y\) (vertical), 1 mark for each pair of points. Put each condition back into the curve: \(3x^2 = 12\), then \(3y^2 = 12\).

### Challenge questions

#### Challenge set

**A2013.** \(z = 0\), \(z = 1\), \(z = -\frac{1}{2} \pm \frac{\sqrt{3}}{2}i\)
<!-- id: specialist-challenge-1 -->

Explanation: With \(z = x + iy\): \(x = x^2 - y^2\) and \(-y = 2xy\). Either \(y = 0\) (then \(x = 0\) or 1) or \(x = -\frac{1}{2}\) (then \(y^2 = \frac{3}{4}\)).

**A2014.** C. \(\frac{2}{3}\)
<!-- id: specialist-challenge-2 -->

Explanation: Write \(\sin^3 x = \sin x(1 - \cos^2 x)\) and substitute \(u = \cos x\): \(\int_0^1 (1 - u^2)\,du = \frac{2}{3}\).

**A2015.** A. 8 m
<!-- id: specialist-challenge-3 -->

Explanation: \(v = 3(t - 1)(t - 3)\) changes sign at \(t = 1\). With \(x = t^3 - 6t^2 + 9t\): \(x(0) = 0\), \(x(1) = 4\), \(x(3) = 0\), so the distance is \(4 + 4 = 8\) m even though the displacement is 0.

**A2016.** Skew
<!-- id: specialist-challenge-4 -->

Explanation: The directions are not parallel. Equating \(x\) and \(y\) gives \(s = 1\), \(t = 0\), but then \(z\) gives \(5 \ne 0\). They do not meet and are not parallel, so they are skew.

**A2017.** D. 1
<!-- id: specialist-challenge-5 -->

Explanation: The roots are \(\text{cis}\left(\frac{k\pi}{3}\right)\); only \(\frac{\pi}{3}\) lies strictly between 0 and \(\frac{\pi}{2}\) (\(z = 1\) lies on the real axis).

**A2018.** \(y = \dfrac{1}{1 - x}\), defined for \(x < 1\)
<!-- id: specialist-challenge-6 -->

Explanation: \(\int y^{-2}\,dy = \int dx\) gives \(-\frac{1}{y} = x + c\), and \(c = -1\). The solution blows up at \(x = 1\), so the interval is \((-\infty, 1)\).

**A2019.** D. 0.072
<!-- id: specialist-challenge-7 -->

Explanation: Two-tailed: \(2\Pr(Z > 1.8) \approx 2 \times 0.0359 = 0.072\). A one-tailed test would give 0.036.

**A2020.** D. \(1 - \frac{\pi}{4}\)
<!-- id: specialist-challenge-8 -->

Explanation: \(\tan^2 x = \sec^2 x - 1\), so the integral is \([\tan x - x]_0^{\pi/4} = 1 - \frac{\pi}{4}\).

**A2021.** Contrapositive: if \(n\) is even, \(n = 2k\), then \(n^2 + 2n = 4k^2 + 4k = 2(2k^2 + 2k)\), which is even. So if \(n^2 + 2n\) is odd, \(n\) must be odd.
<!-- id: specialist-challenge-9 -->

Explanation: Proving the contrapositive (even \(n\) gives even \(n^2 + 2n\)) is logically equivalent and much easier than a direct proof.

**A2022.** B. \(\text{Var}(X_1 + X_2) = 8\) but \(\text{Var}(2X_1) = 16\)
<!-- id: specialist-challenge-10 -->

Explanation: For independent variables variances add: \(4 + 4 = 8\). Scaling one variable by 2 multiplies its variance by \(2^2 = 4\): 16.

### Exam-style questions (mixed topics)

**A2023.** A rational function, an integral and a solid
<!-- id: specialist-x1 -->
*Multi-part question · 11 marks*

**a.** \(f(x) = \dfrac{2}{x - 1} - \dfrac{1}{x + 2}\) *(2 marks)*

1. Write \(\dfrac{x + 5}{(x - 1)(x + 2)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}\), so \(x + 5 = A(x + 2) + B(x - 1)\). *(1 mark)*
2. Substitute \(x = 1\): \(6 = 3A\), so \(A = 2\). Substitute \(x = -2\): \(3 = -3B\), so \(B = -1\). *(1 mark)*

Common mistake: A sign error at \(x = -2\): there \(B(x - 1) = -3B\), so \(B = -1\), not \(1\). Check by recombining the two fractions.

Topic: Partial fractions integration (specialist-4-2)

**b.** \(x = 1\), \(x = -2\) and \(y = 0\) *(2 marks)*

1. The denominator is zero at \(x = 1\) and \(x = -2\) and the numerator is not, so \(x = 1\) and \(x = -2\) are vertical asymptotes. *(1 mark)*
2. The numerator has lower degree than the denominator, so \(f(x) \to 0\) as \(x \to \pm\infty\): \(y = 0\) is a horizontal asymptote. *(1 mark)*

Common mistake: Missing the horizontal asymptote. Both terms of the partial fraction form tend to 0 as \(x \to \pm\infty\), so \(y = 0\) is an asymptote.

Topic: Rational functions and asymptotes (specialist-3-1)

**c.** \(\Big[2\log_e|x - 1| - \log_e|x + 2|\Big]_2^4 = \log_e 9 - \log_e 6 + \log_e 4 = \log_e 6\) *(2 marks)*

1. Using part a, \(\displaystyle\int_2^4 \left(\frac{2}{x - 1} - \frac{1}{x + 2}\right)dx = \Big[2\log_e|x - 1| - \log_e|x + 2|\Big]_2^4\). *(1 mark)*
2. \(= (2\log_e 3 - \log_e 6) - (2\log_e 1 - \log_e 4) = \log_e 9 - \log_e 6 + \log_e 4 = \log_e\left(\frac{9 \times 4}{6}\right) = \log_e 6\). *(1 mark)*

Common mistake: Dropping the coefficient 2 when antidifferentiating \(\frac{2}{x - 1}\), or losing the \(-\log_e 4\) from the lower limit.

Topic: Partial fractions integration (specialist-4-2)

**d.** \(\pi\left(\frac{11}{4} - \frac{4}{3}\log_e 2\right)\) cubic units *(3 marks)*

1. \(V = \pi\displaystyle\int_2^4 f(x)^2\,dx\), where \(f(x)^2 = \dfrac{4}{(x - 1)^2} - \dfrac{4}{(x - 1)(x + 2)} + \dfrac{1}{(x + 2)^2}\). *(1 mark)*
2. Split the middle term: \(\dfrac{4}{(x - 1)(x + 2)} = \dfrac{4}{3}\left(\dfrac{1}{x - 1} - \dfrac{1}{x + 2}\right)\). Then \(\displaystyle\int_2^4 f(x)^2\,dx = \left[-\frac{4}{x - 1}\right]_2^4 - \frac{4}{3}\Big[\log_e|x - 1| - \log_e|x + 2|\Big]_2^4 + \left[-\frac{1}{x + 2}\right]_2^4\). *(1 mark)*
3. \(= \frac{8}{3} - \frac{4}{3}\log_e 2 + \frac{1}{12} = \frac{11}{4} - \frac{4}{3}\log_e 2\), so \(V = \pi\left(\frac{11}{4} - \frac{4}{3}\log_e 2\right)\) cubic units. *(1 mark)*

Common mistake: Squaring term by term, as \(\left(\frac{2}{x - 1}\right)^2 - \left(\frac{1}{x + 2}\right)^2\). That leaves out the cross term \(-2 \times \frac{2}{x - 1} \times \frac{1}{x + 2}\).

Topic: Volumes, arc length and surface area (specialist-4-4)

**e.** \(f'(x) = -\dfrac{2}{(x - 1)^2} + \dfrac{1}{(x + 2)^2}\), and for \(x > 1\), \(\dfrac{1}{(x + 2)^2} < \dfrac{1}{(x - 1)^2} < \dfrac{2}{(x - 1)^2}\), so \(f'(x) < 0\). *(2 marks)*

1. Differentiate the partial fraction form: \(f'(x) = -\dfrac{2}{(x - 1)^2} + \dfrac{1}{(x + 2)^2}\). *(1 mark)*
2. For \(x > 1\), \(0 < x - 1 < x + 2\), so \((x - 1)^2 < (x + 2)^2\) and \(\dfrac{1}{(x + 2)^2} < \dfrac{1}{(x - 1)^2} < \dfrac{2}{(x - 1)^2}\). Therefore \(f'(x) < 0\) for every \(x > 1\). *(1 mark)*

Common mistake: Checking a few values of \(x\). Examples cannot show that a statement holds for all \(x > 1\); the argument has to work for every such \(x\).

Topic: Direct proof and divisibility (specialist-1-2)

**A2024.** A parcel dropped from a drone
<!-- id: specialist-x2 -->
*Multi-part question · 13 marks*

**a.** Separating the variables and using \(v = 0\) when \(t = 0\) gives \(9.8 - 0.2v = 9.8e^{-0.2t}\), so \(v = 49\left(1 - e^{-0.2t}\right)\). *(2 marks)*

1. Separate the variables: \(\displaystyle\int \frac{dv}{9.8 - 0.2v} = \int dt\), so \(-5\log_e(9.8 - 0.2v) = t + c\) (here \(9.8 - 0.2v > 0\)). *(1 mark)*
2. When \(t = 0\), \(v = 0\), so \(c = -5\log_e 9.8\). Then \(\log_e\left(\dfrac{9.8 - 0.2v}{9.8}\right) = -0.2t\), so \(9.8 - 0.2v = 9.8e^{-0.2t}\) and \(v = 49\left(1 - e^{-0.2t}\right)\). *(1 mark)*

Common mistake: Losing the factor \(-5\). The antiderivative of \(\dfrac{1}{9.8 - 0.2v}\) with respect to \(v\) is \(-\dfrac{1}{0.2}\log_e(9.8 - 0.2v) = -5\log_e(9.8 - 0.2v)\).

Topic: Separable first-order differential equations (specialist-5-1)

**b.** 49 m/s *(1 mark)*

1. As \(t \to \infty\), \(e^{-0.2t} \to 0\), so \(v \to 49\) m/s. (Equivalently, \(\frac{dv}{dt} = 0\) when \(9.8 - 0.2v = 0\).) *(1 mark)*

Common mistake: Giving 9.8, which is the initial acceleration in m/s². The terminal velocity is the velocity at which the acceleration becomes zero.

Topic: Variable acceleration and v dv/dx (specialist-6-1)

**c.** 90.13 m *(2 marks)*

1. Distance \(= \displaystyle\int_0^5 49\left(1 - e^{-0.2t}\right)dt = 49\Big[t + 5e^{-0.2t}\Big]_0^5\). *(1 mark)*
2. \(= 49\left(5 + 5e^{-1} - 5\right) = 245e^{-1} \approx 90.13\) m. *(1 mark)*

Common mistake: Using \(s = \frac{1}{2}at^2\) with \(a = 9.8\). The acceleration is not constant here, so constant-acceleration formulas do not apply.

Topic: Variable acceleration and v dv/dx (specialist-6-1)

**d.** 82.1 m *(2 marks)*

1. \(\dfrac{dx}{dv} = \dfrac{v}{9.8 - 0.2v}\), so \(x = \displaystyle\int_0^{30} \frac{v}{9.8 - 0.2v}\,dv\). *(1 mark)*
2. With CAS (or by writing \(\dfrac{v}{9.8 - 0.2v} = -5 + \dfrac{49}{9.8 - 0.2v}\)), \(x = 245\log_e\left(\frac{49}{19}\right) - 150 \approx 82.1\) m. *(1 mark)*

Common mistake: Integrating with respect to \(t\) by mistake. Here the variable of integration is \(v\), so the limits are the velocities 0 and 30.

Topic: Variable acceleration and v dv/dx (specialist-6-1)

**e.i.** \(\text{E}(T) = 7.7\); \(\text{sd}(T) = \sqrt{0.27} \approx 0.520\) *(2 marks)*

1. \(T = X_1 + X_2 + X_3 + 0.5\), so \(\text{E}(T) = 3 \times 2.4 + 0.5 = 7.7\). *(1 mark)*
2. The box's mass is constant and the parcels are independent, so \(\text{Var}(T) = 3 \times 0.3^2 = 0.27\) and \(\text{sd}(T) = \sqrt{0.27} \approx 0.520\). *(1 mark)*

Common mistake: Writing \(\text{Var}(T) = 3^2 \times 0.3^2\). That is the variance of \(3X\), one parcel's mass tripled. Three independent parcels give \(3 \times 0.3^2\).

Topic: Linear combinations of random variables (specialist-8-1)

**e.ii.** \(0.062\) *(1 mark)*

1. \(T\) is normal with mean 7.7 and standard deviation \(\sqrt{0.27}\), so with CAS \(\Pr(T > 8.5) \approx 0.062\). *(1 mark)*

Common mistake: Using the standard deviation of one parcel, 0.3, instead of \(\sqrt{0.27}\).

Topic: Linear combinations of random variables (specialist-8-1)

**f.** \(H_0: \mu = 25\), \(H_1: \mu > 25\); p-value \(\approx 0.0256\); since \(0.0256 < 0.05\), reject \(H_0\). There is evidence that the mean delivery time is more than 25 minutes. *(3 marks)*

1. \(H_0: \mu = 25\) and \(H_1: \mu > 25\), where \(\mu\) is the mean delivery time in minutes. *(1 mark)*
2. If \(H_0\) is true, \(\bar{X}\) is normal with mean 25 and standard deviation \(\frac{4}{\sqrt{36}} = \frac{2}{3}\), so the p-value is \(\Pr(\bar{X} \ge 26.3) = \Pr(Z \ge 1.95) \approx 0.0256\). *(1 mark)*
3. \(0.0256 < 0.05\), so reject \(H_0\): there is evidence at the 5% level that the mean delivery time is greater than 25 minutes. *(1 mark)*

Common mistake: Using the standard deviation 4 instead of the standard error \(\frac{4}{\sqrt{36}}\). The test is about the sample mean, which varies less than single deliveries do.

Topic: Hypothesis testing, p-values and errors (specialist-8-4)

**A2025.** Complex numbers, induction and vectors
<!-- id: specialist-x3 -->
*Multi-part question · 10 marks*

**a.** \(z = 2\,\text{cis}\left(\frac{\pi}{3}\right)\) *(1 mark)*

1. \(|z| = \sqrt{1 + 3} = 2\) and \(\text{Arg}(z) = \tan^{-1}\sqrt{3} = \frac{\pi}{3}\), so \(z = 2\,\text{cis}\left(\frac{\pi}{3}\right)\). *(1 mark)*

Common mistake: Giving the argument as \(\frac{\pi}{6}\). \(\tan\theta = \frac{\sqrt{3}}{1}\) gives \(\frac{\pi}{3}\).

Topic: Cartesian and polar forms (specialist-2-1)

**b.** \(z^6 = 64\) *(2 marks)*

1. \(z^6 = 2^6\,\text{cis}\left(6 \times \frac{\pi}{3}\right) = 64\,\text{cis}(2\pi)\). *(1 mark)*
2. \(\text{cis}(2\pi) = 1\), so \(z^6 = 64\). *(1 mark)*

Common mistake: Multiplying the modulus by 6 instead of raising it to the power 6.

Topic: De Moivre's theorem and roots (specialist-2-2)

**c.** \(w = 2\), \(w = -1 + \sqrt{3}\,i\), \(w = -1 - \sqrt{3}\,i\) *(2 marks)*

1. \(8 = 8\,\text{cis}(2k\pi)\), so \(w = 2\,\text{cis}\left(\frac{2k\pi}{3}\right)\) for \(k = 0, \pm 1\). *(1 mark)*
2. \(w = 2\), \(2\,\text{cis}\left(\pm\frac{2\pi}{3}\right) = -1 \pm \sqrt{3}\,i\). *(1 mark)*

Common mistake: Giving only the real root \(w = 2\). A cubic has three roots in \(\mathbb{C}\), equally spaced around a circle.

Topic: De Moivre's theorem and roots (specialist-2-2)

**d.** The statement holds for \(n = 1\), and if it holds for \(n = k\) it holds for \(n = k + 1\), so by induction it holds for all \(n \in \mathbb{N}\). *(3 marks)*

1. Base case: when \(n = 1\), the left side is 1 and the right side is \(1^2 = 1\), so the statement is true. *(1 mark)*
2. Inductive step: assume \(1 + 3 + \dots + (2k - 1) = k^2\). Then \(1 + 3 + \dots + (2k - 1) + (2k + 1) = k^2 + 2k + 1 = (k + 1)^2\). *(1 mark)*
3. Conclusion: the statement is true for \(n = 1\), and true for \(n = k + 1\) whenever it is true for \(n = k\), so it is true for all \(n \in \mathbb{N}\). *(1 mark)*

Common mistake: Leaving out the conclusion, or assuming what you need to prove for \(k + 1\). Show the \(k + 1\) case from the \(k\) case.

Topic: Mathematical induction (specialist-1-4)

**e.** \(\cos\theta = \frac{4}{9}\) *(2 marks)*

1. \(\mathbf{a} \cdot \mathbf{b} = 2 - 2 + 4 = 4\), and \(|\mathbf{a}| = |\mathbf{b}| = 3\). *(1 mark)*
2. \(\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}||\mathbf{b}|} = \dfrac{4}{9}\). *(1 mark)*

Common mistake: Forgetting to divide by the magnitudes, which gives 4 (not a valid cosine).

Topic: Vector algebra and scalar product (specialist-7-1)

**A2026.** A crate, a particle and a sample of crates
<!-- id: specialist-x4 -->
*Multi-part question · 10 marks*

**a.** 146 N *(2 marks)*

1. Resolve vertically: \(N + 100\sin 30^\circ = 20 \times 9.8\). *(1 mark)*
2. \(N = 196 - 50 = 146\) N. *(1 mark)*

Common mistake: Taking \(N = mg = 196\) N. The rope's upward component reduces the normal force.

Topic: Friction, inclined planes and equilibrium (specialist-6-3)

**b.** 2.14 m/s² *(2 marks)*

1. Net horizontal force: \(100\cos 30^\circ - 0.3 \times 146 \approx 86.60 - 43.80 = 42.80\) N. *(1 mark)*
2. \(a = \dfrac{42.80}{20} \approx 2.14\) m/s². *(1 mark)*

Common mistake: Using friction \(0.3 \times 196\) N instead of \(0.3 \times 146\) N.

Topic: Newton's laws and connected particles (specialist-6-2)

**c.** 3.61 m/s *(2 marks)*

1. \(\dot{\mathbf{r}}(t) = 3\,\mathbf{i} + (4 - 2t)\,\mathbf{j}\), so \(\dot{\mathbf{r}}(1) = 3\,\mathbf{i} + 2\,\mathbf{j}\). *(1 mark)*
2. Speed \(= \sqrt{3^2 + 2^2} = \sqrt{13} \approx 3.61\) m/s. *(1 mark)*

Common mistake: Giving the velocity vector as the answer. Speed is the magnitude of the velocity.

Topic: Vector calculus and particle motion (specialist-7-4)

**d.** \(t = 2\) *(1 mark)*

1. The motion is parallel to the \(x\)-axis when the \(\mathbf{j}\)-component of velocity is zero: \(4 - 2t = 0\), so \(t = 2\). *(1 mark)*

Common mistake: Setting the \(\mathbf{j}\)-component of position to zero. Direction of motion depends on velocity.

Topic: Vector calculus and particle motion (specialist-7-4)

**e.** \((20.03, 20.77)\) *(2 marks)*

1. \(\bar{x} \pm 1.96\dfrac{\sigma}{\sqrt{n}} = 20.4 \pm 1.96 \times \dfrac{1.2}{\sqrt{40}} \approx 20.4 \pm 0.372\). *(1 mark)*
2. The interval is approximately \((20.03, 20.77)\) kg. *(1 mark)*

Common mistake: Using \(\sigma = 1.2\) without dividing by \(\sqrt{40}\). The interval is for the mean, so use the standard error.

Topic: Confidence intervals for the mean (specialist-8-3)

**f.** No: 20 kg is not inside the interval, which suggests the true mean is greater than 20 kg. *(1 mark)*

1. The claimed mean, 20 kg, lies outside \((20.03, 20.77)\), so the sample suggests the mean mass is more than 20 kg. *(1 mark)*

Common mistake: Saying the claim is proven false. A confidence interval gives evidence, not certainty.

Topic: Confidence intervals for the mean (specialist-8-3)

**A2027.** Challenge: a ball kicked across a field
<!-- id: specialist-cx1 -->
*Multi-part question · 9 marks*

**a.** \(\dot{\mathbf{r}} = 20\,\mathbf{i} + (20 - 9.8t)\,\mathbf{j}\); initial speed \(20\sqrt{2} \approx 28.28\) m/s *(2 marks)*

1. Differentiate: \(\dot{\mathbf{r}} = 20\,\mathbf{i} + (20 - 9.8t)\,\mathbf{j}\). *(1 mark)*
2. At \(t = 0\): \(\sqrt{20^2 + 20^2} = 20\sqrt{2} \approx 28.28\) m/s. *(1 mark)*

Common mistake: Giving the velocity vector without its magnitude when speed is asked.

Topic: Vector calculus and particle motion (specialist-7-4)

**b.** 20.41 m *(2 marks)*

1. Highest point when the vertical velocity is zero: \(t = \frac{20}{9.8} \approx 2.041\) s. *(1 mark)*
2. Height \(= 20(2.041) - 4.9(2.041)^2 \approx 20.41\) m. *(1 mark)*

Common mistake: Setting the whole velocity vector to zero; only the vertical component vanishes.

Topic: Variable acceleration and v dv/dx (specialist-6-1)

**c.** 81.63 m *(2 marks)*

1. Lands when \(20t - 4.9t^2 = 0\), so \(t = \frac{20}{4.9} \approx 4.082\) s. *(1 mark)*
2. Horizontal distance \(= 20 \times 4.082 \approx 81.63\) m. *(1 mark)*

Common mistake: Using the time to the highest point instead of the full flight time.

Topic: Vector calculus and particle motion (specialist-7-4)

**d.** \(y = x - 0.01225x^2\) *(2 marks)*

1. From \(x = 20t\), \(t = \frac{x}{20}\). *(1 mark)*
2. \(y = 20 \cdot \frac{x}{20} - 4.9\left(\frac{x}{20}\right)^2 = x - 0.01225x^2\). *(1 mark)*

Common mistake: Squaring only the numerator: \(\left(\frac{x}{20}\right)^2 = \frac{x^2}{400}\).

Topic: Vector equations of lines and planes (specialist-7-3)

**e.** 27.0° *(1 mark)*

1. \(\dot{\mathbf{r}}(1) = 20\,\mathbf{i} + 10.2\,\mathbf{j}\), so the angle is \(\tan^{-1}\left(\frac{10.2}{20}\right) \approx 27.0^\circ\). *(1 mark)*

Common mistake: Using the position vector instead of the velocity vector.

Topic: Vector algebra and scalar product (specialist-7-1)

**A2028.** Challenge: a cooling drink and a hypothesis test
<!-- id: specialist-cx2 -->
*Multi-part question · 10 marks*

**a.** \(k = \frac{1}{10}\log_e\left(\frac{7}{4}\right)\) *(3 marks)*

1. Separate: \(\int \frac{dT}{T - 20} = -k\int dt\), so \(T - 20 = Ae^{-kt}\). *(1 mark)*
2. \(T(0) = 90\) gives \(A = 70\). *(1 mark)*
3. \(60 = 20 + 70e^{-10k}\) gives \(e^{-10k} = \frac{4}{7}\), so \(k = \frac{1}{10}\log_e\left(\frac{7}{4}\right) \approx 0.0560\). *(1 mark)*

Common mistake: Writing \(T = 70e^{-kt}\) and forgetting the room temperature.

Topic: Separable first-order differential equations (specialist-5-1)

**b.** 34.8 minutes *(2 marks)*

1. \(70e^{-kt} = 10\), so \(t = \frac{\log_e 7}{k}\). *(1 mark)*
2. \(t \approx \frac{1.9459}{0.05596} \approx 34.8\) minutes. *(1 mark)*

Common mistake: Solving \(70e^{-kt} = 30\) instead of \(70e^{-kt} = 10\).

Topic: Separable first-order differential equations (specialist-5-1)

**c.** 70.41 °C *(2 marks)*

1. \(T_1 = T_0 + 5 \times \left(-k(T_0 - 20)\right) = 90 - 5k \times 70\). *(1 mark)*
2. \(\approx 90 - 19.59 = 70.41\) °C. *(1 mark)*

Common mistake: Using the exact solution at \(t = 5\) instead of one Euler step.

Topic: Euler's method and slope fields (specialist-5-3)

**d.** \(H_0: \mu = 70\), \(H_1: \mu < 70\); p \(\approx 0.0228\); reject \(H_0\). *(3 marks)*

1. \(H_0: \mu = 70\), \(H_1: \mu < 70\). *(1 mark)*
2. \(z = \frac{68.5 - 70}{3/\sqrt{16}} = -2\), so the p-value \(= \Pr(Z \le -2) \approx 0.0228\). *(1 mark)*
3. \(0.0228 < 0.05\): reject \(H_0\); there is evidence the mean is below 70 °C. *(1 mark)*

Common mistake: Using a two-tailed p-value for a one-sided alternative.

Topic: Hypothesis testing, p-values and errors (specialist-8-4)
