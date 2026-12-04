
# =====================================
#       RULE-BASED AI CHATBOT
#       Project 1 - DecodeLabs
# =====================================

print("====================================")
print("       WELCOME TO AI CHATBOT")
print("====================================")
print("Chatbot se baat karne ke liye message likho.")
print("Band karne ke liye 'exit' likho.")
print("------------------------------------")

# Step 1: Knowledge Base (Dictionary)

responses = {
    "hello": "Hello! Kaise ho?",
    "hi": "Hi! Main tumhari help kar sakta hoon.",
    "hey": "Hey! Welcome to AI Chatbot.",
    "how are you": "Main bilkul theek hoon. Thank you!",
    "what is your name": "Mera naam AI Chatbot hai.",
    "who created you": "Mujhe Python language se banaya gaya hai.",
    "what is ai": "AI ka full form Artificial Intelligence hai.",
    "what is python": "Python ek programming language hai.",
    "thank you": "Welcome! Khushi hui help karke.",
    "bye": "Goodbye! Have a nice day."
}

# Step 2: Continuous Loop

while True:

    # Step 3: User se input lena
    raw_input = input("You: ")

    # Step 4: Input ko clean karna
    user_input = raw_input.lower().strip()

    # Step 5: Exit condition
    if user_input == "exit":
        print("Bot: Chatbot band ho raha hai. Goodbye!")
        break

    # Step 6: Response find karna
    reply = responses.get(
        user_input,
        "Sorry, mujhe samajh nahi aaya. Please dusra question pucho."
    )

    # Step 7: Answer display karna
    print("Bot:", reply)

# =====================================
#             END PROJECT
# =====================================
