import { JavaConcept } from '../types/learning';

export const JAVA_CONCEPTS: JavaConcept[] = [
  {
    id: 'classes-and-objects',
    title: 'Classes and Objects',
    category: 'OOP',
    shortDescription: 'Blueprints for real items like customers, vehicles, and bookings.',
    lineLabel: 'Lines 60–64 & 151',
    jumpLine: 60,
    whatItMeans:
      'A class is like a blank form that describes what details something should have. An object is one real filled-out copy created from that form using the new keyword. In Java, we use classes to group related information together cleanly.',
    whyWeUseIt:
      'Instead of keeping separate loose lists for customer names, phone numbers, and emails, one Customer object keeps everything about one person together. Every vehicle, rental, and payment works the same way.',
    whereInProject:
      'The Customer class defines each customer record, and addDemoFleet() creates real Car objects with new.',
    codeSnippet: `static class Customer implements Serializable {
    String id, name, phone, email;
    Customer(String id, String name, String phone, String email){
        this.id=id; this.name=name; this.phone=phone; this.email=email;
    }
}

// Creating a real Car object from the Car blueprint:
data.vehicles.add(new Car("CAR101","Maruti Swift","Hatchback","Manual","Petrol",5,1500));`,
    understandTheCode: [
      'Customer lists four String fields: id, name, phone, and email.',
      'Whenever a customer books a vehicle, Java creates a new Customer object with their details.',
      'new Car(...) builds one real car ("Maruti Swift") and adds it to our vehicle list.',
    ],
    rememberThis:
      'A class is the blank form; an object is one filled-in copy created with new.',
  },
  {
    id: 'constructors',
    title: 'Constructors',
    category: 'OOP',
    shortDescription: 'Automatic setup code that runs when a new object is created.',
    lineLabel: 'Lines 71–75',
    jumpLine: 71,
    whatItMeans:
      'A constructor is a special block inside a class that runs automatically the moment you create an object with new. It has the exact same name as the class and never has a return type.',
    whyWeUseIt:
      'Constructors make sure an object starts ready to use instead of half-empty. They can also run calculations right away so we do not have to calculate totals manually every time.',
    whereInProject:
      'The Rental constructor automatically calculates the return date, base rent, 5% tax, and total bill as soon as a booking is created.',
    codeSnippet: `Rental(String id, Customer c, Vehicle v, int days, String pickupDate) {
    this.id=id; customerId=c.id; vehicleId=v.id; customerName=c.name;
    this.days=days; this.pickupDate=pickupDate;
    this.expectedReturnDate=calculateReturnDate(pickupDate,days);
    baseAmount=roundMoney(v.calculateRent(days));
    tax=roundMoney(baseAmount*TAX_RATE);
    total=roundMoney(baseAmount+tax);
}`,
    understandTheCode: [
      'Rental(...) takes the booking ID, customer, chosen vehicle, number of days, and pickup date.',
      'It saves the customer and vehicle details so old receipts stay accurate later.',
      'It calculates the expected return date, multiplies daily rate by days, adds 5% tax, and stores the total.',
    ],
    rememberThis:
      'A constructor sets up an object automatically at the moment new creates it.',
    diagram: {
      title: 'What new Rental(...) sets up at once',
      nodes: [
        { label: 'Inputs given', detail: 'Customer, Vehicle, days, pickupDate', tone: 'blush' },
        { label: 'Dates calculated', detail: 'expectedReturnDate & bookedAt', tone: 'lavender' },
        { label: 'Bill calculated', detail: 'baseAmount + 5% tax = total', tone: 'peach' },
        { label: 'Ready to use', detail: 'status starts as ACTIVE', tone: 'cherry' },
      ],
    },
  },
  {
    id: 'this-and-super',
    title: 'this and super',
    category: 'OOP',
    shortDescription: 'Referring to the current object or passing data up to a parent class.',
    lineLabel: 'Lines 43–48',
    jumpLine: 43,
    whatItMeans:
      'this refers to the current object itself—helpful when a parameter has the same name as a field on the class. super(...) calls the parent class constructor so shared fields get filled in first.',
    whyWeUseIt:
      'Car and Bike both share common Vehicle fields like model and daily rate. Using super(...) avoids writing those same assignment lines twice inside both Car and Bike.',
    whereInProject:
      'Car calls super(...) on line 44 to send shared fields up to Vehicle, then uses this.seats for its own field.',
    codeSnippet: `Car(String id, String model, String subtype, String transmission, String fuel, int seats, double rate) {
    super(id,model,subtype,transmission,fuel,rate);
    this.seats=seats;
}

void displayDetails(){ printVehicleDetails(this); }`,
    understandTheCode: [
      'super(...) must be the first line inside Car’s constructor—it hands id, model, subtype, transmission, fuel, and rate to Vehicle.',
      'this.seats = seats; stores the passed seats number inside this Car’s seats field.',
      'printVehicleDetails(this); passes the current Car object itself to the printing helper.',
    ],
    rememberThis:
      'super hands shared setup up to the parent class; this means the current object itself.',
  },
  {
    id: 'methods',
    title: 'Methods',
    category: 'Java Basics',
    shortDescription: 'Named blocks of code that perform one clear task.',
    lineLabel: 'Lines 786 & 820',
    jumpLine: 786,
    whatItMeans:
      'A method is a reusable mini-program with a name. It can take inputs, do a job, and either send back a value or return nothing (void).',
    whyWeUseIt:
      'Without methods, all 851 lines would be stuffed into main() and hard to read. Methods let us name clear jobs like bookingFlow(), roundMoney(), and pause() and reuse them anywhere.',
    whereInProject:
      'roundMoney() rounds currency to 2 decimals, while pause() waits for the user to press Enter.',
    codeSnippet: `private static double roundMoney(double amount){
    return Math.round(amount*100.0)/100.0;
}

private static void pause(String destination){
    System.out.print("\\nPress ENTER to return to "+destination+"...");
    SC.nextLine();
}`,
    understandTheCode: [
      'roundMoney takes a double amount and returns a cleaned-up double rounded to 2 decimal places.',
      'pause has a void return type because it only prints a message and waits for Enter—it does not send back a value.',
      'Both methods can be called from anywhere in VehicleRentalSystem whenever needed.',
    ],
    rememberThis:
      'Methods break a big program into small, named jobs you can call again and again.',
  },
  {
    id: 'static-and-final',
    title: 'Static and final',
    category: 'Java Basics',
    shortDescription: 'Shared class-level items and locked values that cannot change.',
    lineLabel: 'Lines 11–17',
    jumpLine: 11,
    whatItMeans:
      'static means something belongs to the class itself rather than a specific object, so there is only one shared copy. final means a value is locked once set and cannot be changed later.',
    whyWeUseIt:
      'Settings like the 5% tax rate and the save file name apply to the whole program and should never accidentally change while the app runs.',
    whereInProject:
      'The top of VehicleRentalSystem declares static final constants for the scanner, tax rate, save file, and admin login.',
    codeSnippet: `private static final Scanner SC = new Scanner(System.in);
private static final double TAX_RATE = 0.05;
private static final String DATA_FILE = "rental_data.ser";
private static final int MAX_RENTAL_DAYS = 365;
private static SystemData data;`,
    understandTheCode: [
      'TAX_RATE is static (shared everywhere) and final (locked at 0.05, or 5%).',
      'SC is one shared Scanner reading keyboard input for the whole application.',
      'data is static without final because loadData() replaces it with saved records on startup.',
    ],
    rememberThis:
      'static means one shared copy; final means the value cannot be changed later.',
  },
  {
    id: 'abstract-classes-and-abstraction',
    title: 'Abstract Classes',
    category: 'OOP',
    shortDescription: 'A parent blueprint that cannot be created directly on its own.',
    lineLabel: 'Lines 24–39',
    jumpLine: 24,
    whatItMeans:
      'An abstract class defines the common shape of a group of classes without allowing anyone to create a generic object from it directly. Abstract methods inside it have no body—subclasses must fill them in.',
    whyWeUseIt:
      'Nobody rents a vague "Vehicle"—customers rent a concrete Car or Bike. Making Vehicle abstract forces every vehicle type to define how it displays its own category and extra specs.',
    whereInProject:
      'Vehicle is declared as static abstract class Vehicle with three abstract methods and two shared methods.',
    codeSnippet: `static abstract class Vehicle implements Serializable {
    String id, model, subtype, transmission, fuel;
    double dailyRate, batteryKWh;

    abstract VehicleCategory category();
    abstract String extraDetails();
    abstract void displayDetails();

    double calculateRent(int days) { return dailyRate * days; }
}`,
    understandTheCode: [
      'Because Vehicle is marked abstract, writing new Vehicle(...) is not allowed.',
      'abstract String extraDetails(); ends with a semicolon—Car and Bike must provide the real code for it.',
      'calculateRent(int days) is already written here once so both Car and Bike share it automatically.',
    ],
    rememberThis:
      'An abstract class sets the rules for its children, while letting them fill in their own specific details.',
  },
  {
    id: 'inheritance',
    title: 'Inheritance',
    category: 'OOP',
    shortDescription: 'Reusing shared fields and methods from a parent class with extends.',
    lineLabel: 'Lines 40–59',
    jumpLine: 40,
    whatItMeans:
      'Inheritance lets a child class automatically receive all fields and methods from a parent class using extends, then add whatever makes it unique.',
    whyWeUseIt:
      'Cars and Bikes share almost everything (model, fuel, transmission, daily rate, status). Inheritance lets us write those shared fields once in Vehicle instead of repeating them.',
    whereInProject:
      'Car extends Vehicle and adds seats; Bike extends Vehicle and adds engineCC.',
    codeSnippet: `static class Car extends Vehicle {
    int seats;
    Car(String id, String model, String subtype, String transmission, String fuel, int seats, double rate) {
        super(id,model,subtype,transmission,fuel,rate); this.seats=seats;
    }
}

static class Bike extends Vehicle {
    int engineCC;
    // inherits id, model, dailyRate, and calculateRent() from Vehicle
}`,
    understandTheCode: [
      'Car inherits common vehicle properties from Vehicle, so we do not need to write id, model, or dailyRate again.',
      'Car adds only int seats, and Bike adds only int engineCC.',
      'Both automatically inherit calculateRent(int days) and statusText() from Vehicle.',
    ],
    rememberThis:
      'Inheritance lets Car and Bike reuse everything in Vehicle and add only what makes each unique.',
    diagram: {
      title: 'How Car and Bike inherit from Vehicle',
      nodes: [
        { label: 'Vehicle (Parent)', detail: 'id, model, dailyRate, status, calculateRent()', tone: 'lavender' },
        { label: 'Car extends Vehicle', detail: 'Gets all Vehicle fields + adds seats', tone: 'blush' },
        { label: 'Bike extends Vehicle', detail: 'Gets all Vehicle fields + adds engineCC', tone: 'peach' },
      ],
    },
  },
  {
    id: 'method-overriding-and-polymorphism',
    title: 'Method Overriding & Polymorphism',
    category: 'OOP',
    shortDescription: 'One Vehicle variable automatically running Car or Bike behavior.',
    lineLabel: 'Lines 46–58 & 422',
    jumpLine: 422,
    whatItMeans:
      'Method overriding is when a child class writes its own version of a parent method. Polymorphism means you can treat both Car and Bike as a Vehicle, and Java automatically picks the right version at runtime.',
    whyWeUseIt:
      'Our fleet list holds both Cars and Bikes together in one ArrayList<Vehicle>. When comparing two vehicles side by side, one line of code prints seats for a Car and engine CC for a Bike.',
    whereInProject:
      'Car and Bike both override extraDetails(), and compareVehicles() calls it on any selected Vehicle.',
    codeSnippet: `// In Car (line 47):
String extraDetails(){ return "Seats: " + seats + ...; }

// In Bike (line 57):
String extraDetails(){ return "Electric".equalsIgnoreCase(fuel) ? ... : "Engine: " + engineCC + " CC"; }

// Called polymorphically in compareVehicles() (line 422):
rows.add(new String[]{"Specifications", x.extraDetails(), y.extraDetails()});`,
    understandTheCode: [
      'x and y are both declared as Vehicle variables.',
      'If x is actually a Car, x.extraDetails() runs Car’s version and returns seats.',
      'If y is actually a Bike, y.extraDetails() runs Bike’s version and returns engine CC or battery kWh.',
    ],
    rememberThis:
      'Same method call on a Vehicle variable, different result depending on whether the object is a Car or a Bike.',
  },
  {
    id: 'method-overloading',
    title: 'Method Overloading',
    category: 'OOP',
    shortDescription: 'Two methods with the same name but different parameter lists.',
    lineLabel: 'Lines 840–841',
    jumpLine: 840,
    whatItMeans:
      'Method overloading means writing multiple methods in the same class with the exact same name, as long as they take different inputs (parameters).',
    whyWeUseIt:
      'Sometimes we need an integer within a strict menu range (like 0 to 6), and other times we just need any positive whole number. Overloading lets both use the clear name readInt.',
    whereInProject:
      'Lines 840 and 841 define two versions of readInt.',
    codeSnippet: `// Version 1: checks a min and max range
private static int readInt(String prompt, int min, int max){ ... }

// Version 2: checks 0 or higher
private static int readInt(String prompt){ ... }`,
    understandTheCode: [
      'Calling readInt("Choose: ", 0, 6) passes 3 arguments, so Java runs Version 1.',
      'Calling readInt("Amount: ") passes 1 argument, so Java runs Version 2.',
      'Java decides which version to run based on the arguments you pass.',
    ],
    rememberThis:
      'Same method name, different parameters—Java picks the matching version automatically.',
  },
  {
    id: 'interfaces',
    title: 'Interfaces',
    category: 'OOP',
    shortDescription: 'Contracts that give classes abilities like saving or sorting.',
    lineLabel: 'Lines 92 & 354–357',
    jumpLine: 354,
    whatItMeans:
      'An interface is a contract that promises a class supports a specific capability—such as being saved to a file or comparing two items for sorting.',
    whyWeUseIt:
      'Instead of writing our own file-format or sorting engine from scratch, implementing standard Java interfaces lets built-in tools like ObjectOutputStream and Collections.sort() work with our classes.',
    whereInProject:
      'Data classes implement Serializable so they can be saved, and sortByPrice() uses Comparator<Vehicle> to sort cheapest vehicles first.',
    codeSnippet: `static class SystemData implements Serializable { ... }

private static void sortByPrice(List<Vehicle> vehicles) {
    Collections.sort(vehicles, new Comparator<Vehicle>() {
        public int compare(Vehicle a, Vehicle b) {
            int c = Double.compare(a.dailyRate, b.dailyRate);
            return c != 0 ? c : a.id.compareToIgnoreCase(b.id);
        }
    });
}`,
    understandTheCode: [
      'implements Serializable tells Java that SystemData and its models are safe to save to disk.',
      'new Comparator<Vehicle>() teaches Collections.sort() how to compare two vehicles.',
      'It compares dailyRate first, and if two vehicles cost the same, sorts alphabetically by ID.',
    ],
    rememberThis:
      'Interfaces plug your own classes straight into built-in Java tools like saving and sorting.',
  },
  {
    id: 'enums',
    title: 'Enums',
    category: 'Java Basics',
    shortDescription: 'A fixed list of allowed choices that prevents spelling mistakes.',
    lineLabel: 'Lines 19–22',
    jumpLine: 19,
    whatItMeans:
      'An enum defines a fixed set of valid options. Instead of typing plain text like "Available" or "available", an enum limits a variable to exact named constants.',
    whyWeUseIt:
      'If someone accidentally typed "RENTD" in plain text, availability checks would quietly fail. With an enum, Java catches any typo immediately before the program even runs.',
    whereInProject:
      'Four enums at lines 19–22 control vehicle categories, vehicle statuses, rental statuses, and payment methods.',
    codeSnippet: `enum VehicleCategory { CAR, BIKE }
enum VehicleStatus { AVAILABLE, RENTED, UNDER_MAINTENANCE, UNAVAILABLE, REMOVED }
enum RentalStatus { ACTIVE, RETURNED }
enum PaymentMethod { CASH, UPI, CARD }`,
    understandTheCode: [
      'VehicleCategory only allows CAR or BIKE.',
      'VehicleStatus prevents a rented or under-maintenance vehicle from showing up as AVAILABLE.',
      'PaymentMethod restricts recorded payments to CASH, UPI, or CARD.',
    ],
    rememberThis:
      'Use an enum whenever a field only has a few valid choices—never rely on typo-prone text.',
  },
  {
    id: 'arraylist-and-generics',
    title: 'ArrayList, HashMap & Generics',
    category: 'Collections',
    shortDescription: 'Resizable lists and key-value tables with strict item types.',
    lineLabel: 'Lines 94–98 & 597',
    jumpLine: 94,
    whatItMeans:
      'An ArrayList is a list that grows automatically whenever you add items, unlike a fixed-size array. A HashMap stores key-value pairs (like a vehicle ID and its rental count). Generics (<Vehicle>) tell Java what type of item belongs inside.',
    whyWeUseIt:
      'We never know ahead of time how many bookings or vehicles will be added. ArrayLists expand on their own, and HashMap counts the most popular vehicle in a single pass.',
    whereInProject:
      'SystemData holds 5 ArrayLists for the whole system, and statistics() uses a HashMap to count rentals per vehicle.',
    codeSnippet: `// Inside SystemData:
ArrayList<Vehicle> vehicles = new ArrayList<Vehicle>();
ArrayList<Rental> rentals = new ArrayList<Rental>();

// Counting rentals per vehicle in statistics():
Map<String,Integer> rentalCounts = new HashMap<String,Integer>();
for(Rental r : data.rentals){
    Integer count = rentalCounts.get(r.vehicleId);
    rentalCounts.put(r.vehicleId, count == null ? 1 : count + 1);
}`,
    understandTheCode: [
      'ArrayList<Vehicle> accepts both Car and Bike objects and grows as new vehicles are added.',
      'The angle brackets (<Vehicle>) prevent anyone from accidentally putting a Customer inside the vehicles list.',
      'rentalCounts maps each vehicle ID string to how many times it has been rented.',
    ],
    rememberThis:
      'ArrayList grows with your data; HashMap counts by key; Generics keep item types safe.',
  },
  {
    id: 'loops-and-conditions',
    title: 'Loops and Conditions',
    category: 'Control Flow',
    shortDescription: 'Repeating menus, checking rules, and jumping between choices.',
    lineLabel: 'Lines 207–215 & 240',
    jumpLine: 240,
    whatItMeans:
      'Conditions (if/else and switch) let the program pick different actions based on user input. Loops (while, for-each, do-while) keep menus running or scan through lists without repeating code.',
    whyWeUseIt:
      'Menus need to stay open until the user chooses Back or Exit, and search methods need to check every vehicle in the fleet one by one.',
    whereInProject:
      'customerPortal() uses a switch menu inside a while loop, and exploreAndRent() uses a labeled searchLoop.',
    codeSnippet: `searchLoop: while (true) {
    // 1. Choose category and budget
    while (true) {
        // 2. Choose an action from results
        if (action == 0) return;
        if (action == 3) break;               // go pick a new budget
        if (action == 4) continue searchLoop; // jump back to category choice
    }
}`,
    understandTheCode: [
      'while (true) keeps the screen open until return or break exits it.',
      'break exits only the inner loop, sending the user back to budget selection.',
      'continue searchLoop jumps all the way out to the labeled outer loop so the user can pick a new category.',
    ],
    rememberThis:
      'switch picks a branch; loops repeat actions; continue searchLoop jumps straight back to the outer loop.',
  },
  {
    id: 'instanceof-and-casting',
    title: 'instanceof & Type Casting',
    category: 'OOP',
    shortDescription: 'Safely checking whether a Vehicle is a Car or Bike before reading specific fields.',
    lineLabel: 'Lines 369–370',
    jumpLine: 369,
    whatItMeans:
      'When a variable is typed as the general parent Vehicle, Java only lets you see shared fields. instanceof checks what the object actually is at runtime so you can safely cast it and read child-only fields like seats or engineCC.',
    whyWeUseIt:
      'Both Car and Bike sit inside the same Vehicle list, but only a Car has seats and only a Bike has engineCC. Checking instanceof first prevents runtime errors.',
    whereInProject:
      'filterVehicles() checks whether a vehicle is a Car or Bike before filtering by minimum seats or maximum engine CC.',
    codeSnippet: `if (v instanceof Car && minSeats > 0 && ((Car) v).seats < minSeats) continue;
if (v instanceof Bike && maxCC > 0 && ((Bike) v).engineCC > maxCC) continue;`,
    understandTheCode: [
      'v instanceof Car asks: "Is this Vehicle object really a Car?"',
      'Only if that is true does ((Car) v).seats cast v to a Car and read its seats.',
      'If the vehicle does not match the filter, continue skips to the next vehicle.',
    ],
    rememberThis:
      'Always check with instanceof before casting a parent Vehicle into a Car or Bike.',
  },
  {
    id: 'exception-handling',
    title: 'Exception Handling',
    category: 'Files & Safety',
    shortDescription: 'Catching bad input or missing files cleanly instead of crashing.',
    lineLabel: 'Lines 118–125 & 840',
    jumpLine: 840,
    whatItMeans:
      'An exception is an unexpected error while the program is running—such as typing letters when asked for a number, or trying to open a save file that does not exist yet. try-catch handles these errors safely.',
    whyWeUseIt:
      'If a user accidentally types "hello" at a menu prompt, the program should ask again politely instead of crashing and losing unsaved work.',
    whereInProject:
      'readInt() catches NumberFormatException on invalid number typing, and loadData() catches FileNotFoundException on first run.',
    codeSnippet: `try {
    int n = Integer.parseInt(s);
    if (n < min || n > max) {
        System.out.println("Please enter a number between " + min + " and " + max + ".");
        continue;
    }
    return n;
} catch (NumberFormatException e) {
    System.out.println("Invalid input. Enter a whole number.");
}`,
    understandTheCode: [
      'Integer.parseInt(s) tries to convert the user’s typed text into a whole number.',
      'If the text is not a number, Java jumps straight into the catch block instead of crashing.',
      'Because this sits inside a while loop, the user simply gets another chance to enter a valid number.',
    ],
    rememberThis:
      'try-catch turns sudden runtime crashes into helpful prompts so the program keeps running.',
  },
  {
    id: 'file-handling-and-java-nio',
    title: 'File Handling & Java NIO',
    category: 'Files & Safety',
    shortDescription: 'Writing to a temporary file first and safely swapping it into place.',
    lineLabel: 'Lines 128–135',
    jumpLine: 128,
    whatItMeans:
      'Java I/O streams write bytes to files, while Java NIO (Paths and Files) provides safer modern file operations like moving and replacing files.',
    whyWeUseIt:
      'If power went out while overwriting rental_data.ser directly, the save file could get cut in half and corrupted. Writing to a temporary file first protects existing data.',
    whereInProject:
      'saveData() writes to rental_data.ser.tmp first, then uses Files.move() to replace rental_data.ser cleanly.',
    codeSnippet: `Path target = Paths.get(DATA_FILE), temp = Paths.get(DATA_FILE + ".tmp");
try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(temp.toFile()))) {
    out.writeObject(data);
    out.flush();
}
Files.move(temp, target, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);`,
    understandTheCode: [
      'Paths.get(...) creates file paths for both rental_data.ser and rental_data.ser.tmp.',
      'try (...) opens the output stream and closes it automatically when finished.',
      'Files.move swaps the completed temp file over rental_data.ser in one clean step.',
    ],
    rememberThis:
      'Write new data to a .tmp file first, then swap it in—never overwrite your only save file directly.',
  },
  {
    id: 'serialization-and-deserialization',
    title: 'Serialization & Deserialization',
    category: 'Files & Safety',
    shortDescription: 'Saving live Java objects to rental_data.ser and restoring them on startup.',
    lineLabel: 'Lines 92 & 117–130',
    jumpLine: 117,
    whatItMeans:
      'Serialization converts live Java objects in memory into bytes stored in a file. Deserialization reads those bytes back when the program starts again and rebuilds the exact same objects.',
    whyWeUseIt:
      'This lets DriveWay Rentals remember added vehicles, bookings, customers, and payments after you close the terminal—without needing a database server.',
    whereInProject:
      'SystemData bundles all five lists and ID counters; saveData() writes it with writeObject(data), and loadData() reads it back with readObject().',
    codeSnippet: `// Saving in saveData():
out.writeObject(data);

// Loading in loadData():
try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(DATA_FILE))) {
    Object obj = in.readObject();
    if (obj instanceof SystemData) return (SystemData) obj;
}`,
    understandTheCode: [
      'Because SystemData holds all five ArrayLists and counters, one writeObject(data) saves everything together.',
      'On startup, in.readObject() rebuilds SystemData from rental_data.ser.',
      'instanceof SystemData checks the loaded object is valid before returning it.',
    ],
    rememberThis:
      'Serialization saves SystemData to disk; deserialization restores all your records when the app reopens.',
    diagram: {
      title: 'How data survives closing the app',
      nodes: [
        { label: 'In Memory', detail: 'SystemData (all 5 lists & counters)', tone: 'lavender' },
        { label: 'saveData()', detail: 'Serializes into rental_data.ser', tone: 'cherry' },
        { label: 'loadData()', detail: 'Restores SystemData on next run', tone: 'blush' },
      ],
    },
  },
];
