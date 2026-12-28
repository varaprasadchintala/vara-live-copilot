window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "JAVA CODING",
    q: "Java Program: Reverse a String without using StringBuilder.reverse().",
    keys: "reverse string backward loop charat coding program java",
    a: `Approach: Start a backward for-loop from the last index (str.length() - 1) down to index 0, appending each character using str.charAt(i) into a result string.\nEdge Cases: Check for null input to prevent NullPointerException, and handle empty or single-character strings cleanly.`,
    code: `String str = "Automation";
String rev = "";
for (int i = str.length() - 1; i >= 0; i--) {
    rev = rev + str.charAt(i);
}
System.out.println("Reversed: " + rev);`,
    cross: "How would you check if a String is a Palindrome using this same logic?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Check if a String is a Palindrome (e.g., Madam).",
    keys: "palindrome string reverse equalsignorecase madam level coding",
    a: `Approach: Reverse the input string using a backward for-loop with charAt(), then compare the original string with the reversed string using equalsIgnoreCase().\nEdge Cases: Use equalsIgnoreCase() so uppercase letters like 'Madam' pass, and handle null or whitespace inputs.`,
    code: `String str = "Madam";
String rev = "";
for (int i = str.length() - 1; i >= 0; i--) {
    rev = rev + str.charAt(i);
}
if (str.equalsIgnoreCase(rev)) {
    System.out.println("Palindrome");
} else {
    System.out.println("Not a Palindrome");
}`,
    cross: "How do you reverse each word in a sentence while keeping word order?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Reverse each word in a sentence (e.g., 'Java Selenium' -> 'avaJ muineleS').",
    keys: "reverse each word sentence split words loop coding",
    a: `Approach: Split the sentence by spaces using str.split(" "), reverse each word individually with a backward for-loop, and append it to the final result.\nEdge Cases: Multiple consecutive spaces between words and trailing spaces.`,
    code: `String sentence = "Java Selenium";
String[] words = sentence.split(" ");
String result = "";
for (String w : words) {
    String revWord = "";
    for (int i = w.length() - 1; i >= 0; i--) {
        revWord = revWord + w.charAt(i);
    }
    result = result + revWord + " ";
}
System.out.println(result.trim());`,
    cross: "How do you find duplicate elements in an integer array?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Find duplicate elements in an Array (Loop-First & HashSet).",
    keys: "duplicate elements array numbers hashset nested loop coding",
    a: `Approach: Using a nested loop, compare each element arr[i] with every subsequent element arr[j = i + 1]. Alternatively, iterate once and add elements into a HashSet—if set.add(num) returns false, it is a duplicate.\nEdge Cases: Elements repeating 3 or more times (HashSet avoids printing duplicates multiple times) and empty arrays.`,
    code: `// 1. Loop-First Approach
int[] arr = {1, 2, 3, 2, 4, 1};
for (int i = 0; i < arr.length; i++) {
    for (int j = i + 1; j < arr.length; j++) {
        if (arr[i] == arr[j]) {
            System.out.println("Duplicate: " + arr[i]);
        }
    }
}

// 2. Clean HashSet Approach
HashSet<Integer> seen = new HashSet<>();
for (int num : arr) {
    if (!seen.add(num)) {
        System.out.println("Unique Duplicate: " + num);
    }
}`,
    cross: "How do you find duplicate characters in a String?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Find duplicate characters in a String.",
    keys: "duplicate characters string tochararray hashset loop coding",
    a: `Approach: Convert the string to a character array using s.toCharArray() and insert each character into a HashSet<Character>—whenever set.add(ch) returns false, print the duplicate character.\nEdge Cases: Case sensitivity ('A' vs 'a'—convert with toLowerCase() if case-insensitive) and spaces.`,
    code: `String s = "programming";
HashSet<Character> set = new HashSet<>();
for (char ch : s.toCharArray()) {
    if (!set.add(ch)) {
        System.out.println("Duplicate char: " + ch);
    }
}`,
    cross: "How do you count the occurrence of every character in a String using HashMap?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Count character occurrences in a String using HashMap.",
    keys: "character count occurrence frequency hashmap containskey get put coding",
    a: `Approach: Iterate through each character of the string and store frequencies in a HashMap<Character, Integer>. If map.containsKey(ch) is true, increment the existing count by 1; otherwise put 1.\nEdge Cases: Ignore spaces if needed and handle null or empty strings.`,
    code: `String str = "automation";
HashMap<Character, Integer> map = new HashMap<>();
for (char ch : str.toCharArray()) {
    if (map.containsKey(ch)) {
        map.put(ch, map.get(ch) + 1);
    } else {
        map.put(ch, 1);
    }
}
System.out.println(map);`,
    cross: "How do you find the first non-repeating character in a String?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Find Largest and Second Largest number in an Array.",
    keys: "largest second largest max number array sort loop coding",
    a: `Approach: Track two variables, largest and secondLargest, in a single pass—whenever a number exceeds largest, shift old largest to secondLargest and update largest. You can also sort an ArrayList via Collections.sort(list) and pick size()-1 and size()-2.\nEdge Cases: Duplicate largest values (e.g., {90, 90, 75}) and negative numbers.`,
    code: `int[] arr = {10, 45, 20, 90, 75};
int largest = Integer.MIN_VALUE;
int secondLargest = Integer.MIN_VALUE;
for (int i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
        secondLargest = largest;
        largest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] != largest) {
        secondLargest = arr[i];
    }
}
System.out.println("Largest: " + largest + ", Second: " + secondLargest);`,
    cross: "How do you swap two numbers without using a third temporary variable?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Swap two numbers without a third variable, and check Prime / Fibonacci.",
    keys: "swap two numbers without third variable prime number fibonacci series coding",
    a: `Approach: Add both numbers into a (a = a + b), subtract b from the sum to get original a into b (b = a - b), and subtract new b from a to get original b into a (a = a - b).\nEdge Cases: Arithmetic overflow for very large integers.`,
    code: `int a = 10, b = 20;
a = a + b; // 30
b = a - b; // 10
a = a - b; // 20
System.out.println("a=" + a + ", b=" + b);`,
    cross: "How do you generate the Fibonacci series up to N terms?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Print Fibonacci series and check if a number is Prime.",
    keys: "fibonacci series prime number loop modulo coding",
    a: `Approach: For Fibonacci, start with first = 0 and second = 1, print first, compute next = first + second, and shift values inside a for-loop. For Prime check, loop from 2 to num / 2 and verify num % i != 0.\nEdge Cases: Numbers less than or equal to 1 are not prime.`,
    code: `// Fibonacci Series (first 7 terms)
int n = 7, first = 0, second = 1;
for (int i = 1; i <= n; i++) {
    System.out.print(first + " ");
    int next = first + second;
    first = second;
    second = next;
}`,
    cross: "How do you count vowels and consonants in a String?"
  },
  {
    cat: "JAVA CODING",
    q: "Java Program: Count Vowels and Consonants in a String.",
    keys: "count vowels consonants string tolowercase loop coding",
    a: `Approach: Convert the string to lowercase, loop through each character, check if it is between 'a' and 'z', and increment the vowel counter if it matches a, e, i, o, or u—otherwise increment consonants.\nEdge Cases: Ignore digits, spaces, and special characters.`,
    code: `String str = "Playwright Java";
str = str.toLowerCase();
int vowels = 0, consonants = 0;
for (int i = 0; i < str.length(); i++) {
    char ch = str.charAt(i);
    if (ch >= 'a' && ch <= 'z') {
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
            vowels++;
        } else {
            consonants++;
        }
    }
}
System.out.println("Vowels: " + vowels + ", Consonants: " + consonants);`,
    cross: "What is the time complexity of this loop?"
  }
);window.COPILOT_BANK = window.COPILOT_BANK || [];

window.COPILOT_BANK.push(
  {
    cat: "JAVA CODING (MULTI-APPROACH)",
    q: "Reverse a String — All 3 Ways (Loop, Two-Pointer Char Array, StringBuilder).",
    keys: "reverse string without loop two pointer char array stringbuilder streams all ways",
    a: `Method 1 (Backward Loop): Read charAt(i) from length-1 down to 0.\nMethod 2 (Two-Pointer Swap - In-Place): Convert to char[], swap left and right pointers until they meet.\nMethod 3 (Built-in): Use new StringBuilder(str).reverse().toString().`,
    code: `String s = "Selenium";

// Method 1: Backward Loop
String rev = "";
for (int i = s.length() - 1; i >= 0; i--) {
    rev += s.charAt(i);
}

// Method 2: Two-Pointer Swap (No extra String concatenation)
char[] ch = s.toCharArray();
int left = 0, right = ch.length - 1;
while (left < right) {
    char temp = ch[left];
    ch[left++] = ch[right];
    ch[right--] = temp;
}
System.out.println(new String(ch));

// Method 3: Built-in StringBuilder
System.out.println(new StringBuilder(s).reverse());`,
    cross: "Why is Two-Pointer or StringBuilder better than rev += s.charAt(i) inside a loop?"
  },
  {
    cat: "JAVA CODING (MULTI-APPROACH)",
    q: "Remove Duplicates from Array / String — All 3 Ways (Loop, LinkedHashSet, Java 8 Streams).",
    keys: "remove duplicates array string without hashset linkedhashset streams preserve order",
    a: `Method 1 (Pure Loop - No Collections): Check indexOf(ch) == -1 before adding to result string.\nMethod 2 (LinkedHashSet): Preserves original insertion order while removing duplicates.\nMethod 3 (Java 8 Streams): Use Arrays.stream(arr).distinct().toArray().`,
    code: `// String: Remove duplicates preserving order
String s = "banana";

// Method 1: Pure Loop (No Set)
String unique = "";
for (int i = 0; i < s.length(); i++) {
    char c = s.charAt(i);
    if (unique.indexOf(c) == -1) {
        unique += c;
    }
}
System.out.println(unique); // ban

// Method 2: LinkedHashSet (Preserves order)
Set<Character> set = new LinkedHashSet<>();
for (char c : s.toCharArray()) set.add(c);

// Method 3: Java 8 Streams (Array)
int[] arr = {1, 2, 2, 3, 1, 4};
int[] distinctArr = Arrays.stream(arr).distinct().toArray();`,
    cross: "Difference between HashSet and LinkedHashSet when removing duplicates?"
  },
  {
    cat: "JAVA CODING (MULTI-APPROACH)",
    q: "Character Occurrence Count — All 3 Ways (HashMap, ASCII Int Array without Map, Java 8 Streams).",
    keys: "character count frequency without hashmap ascii array groupingby streams",
    a: `Method 1 (HashMap): Standard key-value frequency map.\nMethod 2 (Without HashMap - ASCII Array): Use int[256] freq array indexed by character ASCII code.\nMethod 3 (Java 8 Streams): Use str.chars().mapToObj().collect(Collectors.groupingBy(...)).`,
    code: `String s = "automation";

// Method 1: HashMap
Map<Character, Integer> map = new HashMap<>();
for (char c : s.toCharArray()) {
    map.put(c, map.getOrDefault(c, 0) + 1);
}

// Method 2: Without HashMap (int[256] array)
int[] freq = new int[256];
for (int i = 0; i < s.length(); i++) {
    freq[s.charAt(i)]++;
}
for (int i = 0; i < 256; i++) {
    if (freq[i] > 0) System.out.println((char) i + " = " + freq[i]);
}`,
    cross: "How do you print only duplicate characters with their counts?"
  },
  {
    cat: "JAVA CODING",
    q: "Find the First Non-Repeating Character in a String (LinkedHashMap & indexOf Loop).",
    keys: "first non repeating character unique string linkedhashmap indexof lastindexof",
    a: `Method 1 (Pure Loop - No Map): A character is unique if s.indexOf(ch) == s.lastIndexOf(ch).\nMethod 2 (LinkedHashMap): Count frequencies in insertion order, then return the first key with count == 1.`,
    code: `String s = "swiss";

// Method 1: Pure Loop (Super clean!)
for (int i = 0; i < s.length(); i++) {
    char c = s.charAt(i);
    if (s.indexOf(c) == s.lastIndexOf(c)) {
        System.out.println("First non-repeating: " + c); // w
        break;
    }
}

// Method 2: LinkedHashMap
Map<Character, Integer> map = new LinkedHashMap<>();
for (char c : s.toCharArray()) map.put(c, map.getOrDefault(c, 0) + 1);
for (Map.Entry<Character, Integer> e : map.entrySet()) {
    if (e.getValue() == 1) { System.out.println(e.getKey()); break; }
}`,
    cross: "Why did we use LinkedHashMap instead of HashMap here?"
  },
  {
    cat: "JAVA CODING",
    q: "Check if Two Strings are Anagrams (e.g., 'listen' and 'silent').",
    keys: "anagram two strings sort arrays equals listen silent frequency",
    a: `Approach: First check if both strings have the same length. Convert both to lowercase char arrays, sort them with Arrays.sort(), and compare using Arrays.equals().\nEdge Cases: Different lengths return false immediately; ignore spaces and letter case.`,
    code: `String s1 = "Listen";
String s2 = "Silent";

char[] a1 = s1.toLowerCase().toCharArray();
char[] a2 = s2.toLowerCase().toCharArray();

Arrays.sort(a1);
Arrays.sort(a2);

if (Arrays.equals(a1, a2)) {
    System.out.println("Anagram");
} else {
    System.out.println("Not Anagram");
}`,
    cross: "How would you check Anagram without using Arrays.sort()?"
  },
  {
    cat: "JAVA CODING",
    q: "Move All Zeros to the End of an Array while maintaining order (e.g., {0, 1, 0, 3, 12} -> {1, 3, 12, 0, 0}).",
    keys: "move zeros end array in-place pointer index shifting",
    a: `Approach: Maintain an insertPos pointer at 0. Loop through the array and copy every non-zero element to arr[insertPos++], then fill the remaining indices up to arr.length with 0.\nEdge Cases: Array with all zeros or no zeros at all.`,
    code: `int[] arr = {0, 1, 0, 3, 12};
int index = 0;

for (int i = 0; i < arr.length; i++) {
    if (arr[i] != 0) {
        arr[index++] = arr[i];
    }
}
while (index < arr.length) {
    arr[index++] = 0;
}
System.out.println(Arrays.toString(arr)); // [1, 3, 12, 0, 0]`,
    cross: "What is the space complexity of this solution?"
  },
  {
    cat: "JAVA CODING",
    q: "Find the Missing Number in an Array of 1 to N (e.g., {1, 2, 4, 5} -> 3).",
    keys: "missing number array 1 to n sum formula n*(n+1)/2",
    a: `Approach: Calculate the expected sum of numbers from 1 to N using N * (N + 1) / 2, subtract the actual sum of all array elements, and the difference is the missing number.\nEdge Cases: Missing number is 1 or N itself.`,
    code: `int[] arr = {1, 2, 4, 5};
int n = 5;
int expectedSum = n * (n + 1) / 2;
int actualSum = 0;

for (int num : arr) {
    actualSum += num;
}
System.out.println("Missing Number: " + (expectedSum - actualSum)); // 3`,
    cross: "What if there are multiple missing numbers in an unsorted array?"
  },
  {
    cat: "JAVA CODING",
    q: "Count Word Occurrences in a Sentence (e.g., 'Java is easy and Java is powerful').",
    keys: "word count sentence split hashmap frequency words",
    a: `Approach: Split the sentence by whitespace using split("\\s+") and count each word's frequency inside a HashMap<String, Integer>.\nEdge Cases: Multiple spaces between words and case differences (convert toLowerCase() if needed).`,
    code: `String text = "Java is easy and Java is powerful";
String[] words = text.toLowerCase().split("\\s+");
Map<String, Integer> map = new HashMap<>();

for (String w : words) {
    map.put(w, map.getOrDefault(w, 0) + 1);
}
System.out.println(map); // {java=2, is=2, easy=1, and=1, powerful=1}`,
    cross: "How do you print only the words that appear more than once?"
  },
  {
    cat: "JAVA CODING",
    q: "Reverse an Array In-Place without creating a second array.",
    keys: "reverse array in place two pointers swap left right",
    a: `Approach: Use two pointers—left at 0 and right at arr.length - 1—and swap arr[left] with arr[right] while left < right.\nEdge Cases: Empty array or single-element array.`,
    code: `int[] arr = {10, 20, 30, 40, 50};
int left = 0, right = arr.length - 1;

while (left < right) {
    int temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
}
System.out.println(Arrays.toString(arr)); // [50, 40, 30, 20, 10]`,
    cross: "How do you sort an Array in ascending order without using Arrays.sort() (Bubble Sort)?"
  },
  {
    cat: "JAVA CODING",
    q: "Sort an Array without using Arrays.sort() (Simple Bubble Sort Loop).",
    keys: "sort array without arrays.sort bubble sort ascending order loop",
    a: `Approach: Use two nested loops to compare adjacent elements arr[j] and arr[j + 1], swapping them whenever arr[j] > arr[j + 1] so larger values bubble to the end.\nEdge Cases: Already sorted array and duplicate values.`,
    code: `int[] arr = {40, 10, 50, 20, 30};

for (int i = 0; i < arr.length - 1; i++) {
    for (int j = 0; j < arr.length - 1 - i; j++) {
        if (arr[j] > arr[j + 1]) {
            int temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}
System.out.println(Arrays.toString(arr)); // [10, 20, 30, 40, 50]`,
    cross: "How do you extract digits and sum all numbers inside a mixed String (e.g., 'a1b2c3' -> 6)?"
  }
);

