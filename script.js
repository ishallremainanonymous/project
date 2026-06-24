// A long string of example code (e.g., Linux Kernel source code)
const codeBank = `
#include <linux/module.h>
#include <linux/kernel.h>
#include <linux/init.h>

MODULE_LICENSE("GPL");
MODULE_AUTHOR("Hacker");
MODULE_DESCRIPTION("A Simple Hello World Module");

static int __init hello_init(void) {
    printk(KERN_INFO "Hello, World! Initializing the hacking module...\\n");
    return 0;
}

static void __exit hello_exit(void) {
    printk(KERN_INFO "Goodbye, World! Exiting hacking module.\\n");
}

module_init(hello_init);
module_exit(hello_exit);

// Bypassing the firewall...
int bypass_firewall() {
    int auth_status = 0;
    // Accessing mainframe memory
    char* memory_pointer = 0x000FF00;
    if(memory_pointer != NULL) {
        auth_status = 1;
    }
    return auth_status;
}
`;

let currentText = "";
let index = 0;
// Controls how many characters appear per keypress
const speed = 3; 

document.addEventListener('keydown', function(event) {
    // Prevent standard browser shortcuts (like Ctrl+R refreshing)
    event.preventDefault(); 

    // Add characters to our output string
    currentText += codeBank.substring(index, index + speed);
    index = (index + speed) % codeBank.length;

    // Update the HTML
    document.getElementById('code-area').innerHTML = currentText;

    // Auto-scroll to the bottom of the page
    window.scrollTo(0, document.body.scrollHeight);
});


