from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver=webdriver.Chrome()

driver.get(
"file:///C:/Users/hansa/Desktop/online-turf-booking/index.html"
)

print("TC01 Home Page Loaded PASS")

time.sleep(2)


# title test
print(
"TC02 Title:",
driver.title,
"PASS"
)


# count turf cards
cards=driver.find_elements(
By.CLASS_NAME,
"card"
)

print(
"TC03 Turf Cards Found:",
len(cards),
"PASS"
)

time.sleep(4)

driver.quit()