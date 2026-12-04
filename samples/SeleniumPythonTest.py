import time
import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

@pytest.fixture
def driver():
    # Setup Chrome options and driver
    options = webdriver.ChromeOptions()
    options.add_argument("--headless")
    driver = webdriver.Chrome(options=options)
    yield driver
    # Tear down
    driver.quit()

def test_login_flow(driver):
    # Navigate
    driver.get("https://the-internet.herokuapp.com/login")
    
    # Implicit Wait setting
    driver.implicitly_wait(10)
    
    # Enter credentials
    driver.find_element(By.ID, "username").send_keys("tomsmith")
    driver.find_element(By.NAME, "password").send_keys("SuperSecretPassword!")
    
    # Click submit
    driver.find_element(By.CSS_SELECTOR, "button[type='submit']").click()
    
    # Explicit wait for success alert
    wait = WebDriverWait(driver, 10)
    success_message = wait.until(
        EC.visibility_of_element_located((By.CLASS_NAME, "flash.success"))
    )
    
    # Assert conditions
    assert "You logged into a secure area!" in success_message.text
    
    # Take screenshot
    driver.save_screenshot("login_success.png")
