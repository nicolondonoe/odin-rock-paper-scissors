# odin-rock-paper-scissors
Rock paper scissors project from TOP Foundations course

Pseudocode:

DEFINE humanScore
DEFINE computerScore



    FUNCTION getComputerChoice
        Define random number
        Generate a random number within 0 and 2

        IF random number is 0 
            Computer choice is rock
        ELSE IF  random number is 1
            Computer choice is paper
        ELSE 
            Computer choice is scissors

    FUNCTION getHumanChoice
        Define user
        Prompt the user for his choice

    FUNCTION playRound 

        DEFINE humanSelection 
        DEFINE computerSelection 

        Make human choice lowercase

        IF human choice equals computer choice 
            return tie
        ELSE 
            IF human choice is rock and computer choice is scissors
                Add 1 to human score
                Print 'You win!'
            ELSE IF human choice is rock
                Add 1 to computer score
                Print 'You lose!'
            
            IF human choice is paper and computer choice is rock
                Add 1 to human score
                Print 'You win!'
            ELSE IF human choice is paper
                Add 1 to computer score
                Print 'You lose!'
            
            IF human choice is scissors and computer choice is paper
                Add 1 to human score
                Print 'You win!'
            ELSE IF human choice is scissors
                Add 1 to computer score
                Print 'You lose!'
            

    FUNCTION play game

        DEFINE round result
        DEFINE round

            FOR 5 times (i = 0)

            Set round to 1 more than the counter
                

                Store playround in round
                IF round result equals tie
                    substract 1 to i
                    Print it's a tie

        IF user score is greater than computer score
            print you won!
        ELSE 
            print you lost...








        
        


    

    
    

